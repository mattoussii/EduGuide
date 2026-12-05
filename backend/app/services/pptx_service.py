from pptx import Presentation


def extract_text_from_pptx(file_path: str):
    prs = Presentation(file_path)

    text = []

    for slide in prs.slides:
        for shape in slide.shapes:
            if hasattr(shape, "text"):
                text.append(shape.text)

    return "\n".join(text)
