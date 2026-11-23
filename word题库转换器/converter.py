"""Convert a Word question bank (.docx) into JavaScript question arrays.

Supported source layout:
- Assignment title: 第X次作业、...
- Question: 1. (单选题) question text
- Options: A. option text (one option per paragraph)
- Answer line: 我的答案:...;正确答案:B:...;
- Explanations and scores are ignored.

Each assignment in the same Word document is exported to a separate .js file.
"""

import json
import re
import sys
from pathlib import Path
from docx import Document

ASSIGNMENT_RE = re.compile(r"^第\s*\d+\s*次作业[、，,：:]?.*$")
QUESTION_RE = re.compile(
    r"^\s*(\d+)\s*[.、．)]\s*"
    r"(?:[（(]\s*(单选题|多选题|判断题|填空题)\s*[）)]\s*)?"
    r"(.*)$"
)
OPTION_RE = re.compile(r"^\s*([A-H])\s*[.、．)]\s*(.*?)\s*$", re.I)
SCORE_RE = re.compile(r"^\d+(?:\.\d+)?\s*分$")

#题型映射：中文题型->javascript使用的英文标志
Type_MAPPING={
    "单选题":"single",
    "多选题":"multi",
    "判断题":"judge",
    "填空题":"fill"
}


def get_correct_answer(text, options):
    """Read the '正确答案' field and return option keys."""
    match = re.search(r"正确答案\s*[:：]\s*([^;；]+)", text)
    if not match:
        return []

    raw = match.group(1).strip()

    # Common choice format: B:option text, or AB:option text
    choice = re.match(r"^([A-H](?:\s*[,，、]?\s*[A-H])*)\s*[:：]", raw, re.I)
    if choice:
        return list(re.sub(r"[^A-H]", "", choice.group(1).upper()))

    # Judgment format: 正确答案:对 / 错
    judgment_map = {"对": "对", "错": "错", "正确": "对", "错误": "错", "√": "对", "×": "错"}
    if raw in judgment_map:
        target = judgment_map[raw]
        for option in options:
            if option["text"].strip() == target:
                return [option["key"]]

    return []


def parse_document(docx_path):
    doc = Document(docx_path)
    assignments = []
    current_question = None
    in_analysis = False

    def flush_question():
        nonlocal current_question
        if current_question is not None:
            assignments[-1]["questions"].append(current_question)
            current_question = None

    for paragraph in doc.paragraphs:
        text = paragraph.text.replace("\xa0", " ").strip()
        if not text:
            continue

        if ASSIGNMENT_RE.match(text):
            flush_question()
            assignments.append({"title": text, "questions": []})
            in_analysis = False
            continue

        if not assignments:
            continue

        # Ignore score paragraphs such as 1分 or 2.2分.
        if SCORE_RE.fullmatch(text):
            continue

        question_match = QUESTION_RE.match(text)
        # A real question either has an explicit type marker, or is numbered
        # with a dot followed by whitespace. This prevents 97.7分 being read as Q97.
        is_question = question_match and (
            question_match.group(2) is not None
            or re.match(r"^\d+\.\s+", text) is not None
        )
        if is_question:
            flush_question()
            current_question = {
                "id": int(question_match.group(1)),

                #提取题型并转换为英文标识
                "type":Type_MAPPING.get(
                    question_match.group(2),
                    "unknown"
                ),
                "question": question_match.group(3).strip(),
                "options": [],
                "answer": [],
            }
            in_analysis = False
            continue

        if current_question is None:
            continue

        if text.startswith("答案解析"):
            in_analysis = True
            continue
        if in_analysis:
            continue

        if "正确答案" in text:
            current_question["answer"] = get_correct_answer(
                text, current_question["options"]
            )
            continue

        if text.startswith("我的答案"):
            continue

        option_match = OPTION_RE.match(text)
        if option_match:
            current_question["options"].append({
                "key": option_match.group(1).upper(),
                "text": option_match.group(2).strip(),
            })
            continue

        # Word may split a long question/option into consecutive paragraphs.
        if current_question["options"]:
            current_question["options"][-1]["text"] += text
        else:
            current_question["question"] += text

    flush_question()
    return assignments


def validate(assignments):
    errors = []
    for assignment in assignments:
        seen_ids = set()
        for question in assignment["questions"]:
            qid = question["id"]
            if qid in seen_ids:
                errors.append(f"{assignment['title']}：题号 {qid} 重复")
            seen_ids.add(qid)
            if question["type"] == "unknown":
                errors.append(
        f"{assignment['title']}：第 {qid} 题无法识别题型"
                  )
            if not question["question"]:
                errors.append(f"{assignment['title']}：第 {qid} 题缺少题干")
            if not question["options"]:
                errors.append(f"{assignment['title']}：第 {qid} 题缺少选项")
            if not question["answer"]:
                errors.append(f"{assignment['title']}：第 {qid} 题没有识别到正确答案")

            keys = {option["key"] for option in question["options"]}
            for answer in question["answer"]:
                if answer not in keys:
                    errors.append(
                        f"{assignment['title']}：第 {qid} 题答案 {answer} 不在选项中"
                    )
    return errors


def safe_filename(title):
    name = re.sub(r"^第\s*\d+\s*次作业[、，,：:]?\s*", "", title)
    name = re.sub(r"[\\/:*?\"<>|]", "_", name).strip(" ._")
    return name or "questions"


def main():
    source = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("input") / "题库.docx"
    output_dir = Path(sys.argv[2]) if len(sys.argv) > 2 else Path("output")

    if not source.exists():
        raise SystemExit(f"找不到 Word 文件：{source}")

    output_dir.mkdir(parents=True, exist_ok=True)
    assignments = parse_document(source)
    errors = validate(assignments)

    if errors:
        print("发现解析问题，暂不导出：")
        for error in errors:
            print(" -", error)
        raise SystemExit(1)

    for index, assignment in enumerate(assignments, start=1):
        filename = f"{index}_{safe_filename(assignment['title'])}.js"
        output_path = output_dir / filename
        js = "window.QUESTIONS = " + json.dumps(
            assignment["questions"], ensure_ascii=False, indent=2
        ) + ";\n"
        output_path.write_text(js, encoding="utf-8")
        print(f"已导出：{output_path}（{len(assignment['questions'])} 题）")

    print(f"\n完成：共识别 {len(assignments)} 份作业，{sum(len(a['questions']) for a in assignments)} 道题。")


if __name__ == "__main__":
    main()
