
from io import BytesIO

from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.units import mm
from reportlab.lib.enums import TA_CENTER, TA_LEFT

from reportlab.platypus import (
    BaseDocTemplate,
    PageTemplate,
    Frame,
    LongTable,
    TableStyle,
    Paragraph,
    NextPageTemplate,
)

from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle

# PAGE HEADER - FIRST PAGE

def first_page_header(canvas, doc):

    canvas.saveState()

    width, height = A4

    # College name
    canvas.setFont("Helvetica-Bold", 19)

    canvas.drawCentredString(
        width / 2,
        height - 42,
        "Government College of Engineering, Jalgaon"
    )

    # Horizontal line
    canvas.setLineWidth(0.8)

    canvas.line(
        30,
        height - 65,
        width - 30,
        height - 65
    )

    # Report title
    canvas.setFont("Helvetica", 12)

    canvas.drawCentredString(
        width / 2,
        height - 100,
        f"Attendance record of academic year {doc.academic_year}, "
        f"for {doc.semester} semester"
    )

    # Second horizontal line
    canvas.line(
        130,
        height - 130,
        width - 130,
        height - 130
    )

    # Department and subject - Left side
    canvas.setFont("Helvetica", 11)

    canvas.drawString(
        40,
        height - 165,
        f"Department : {doc.department_name}"
    )

    canvas.drawString(
        40,
        height - 200,
        f"Subject : {doc.subject_name}"
    )

    # Date range - Right side
    canvas.drawString(
        width / 2 + 20,
        height - 165,
        f"From : {doc.start_date}"
    )

    canvas.drawString(
        width / 2 + 20,
        height - 200,
        f"To : {doc.end_date}"
    )

    canvas.restoreState()

# PAGE HEADER - SECOND AND SUBSEQUENT PAGES

def other_page_header(canvas, doc):

    canvas.saveState()

    width, height = A4

    canvas.setFont("Helvetica-Bold", 19)

    canvas.drawCentredString(
        width / 2,
        height - 42,
        "Government College of Engineering, Jalgaon"
    )

    canvas.setLineWidth(0.8)

    canvas.line(
        20,
        height - 65,
        width - 20,
        height - 65
    )

    canvas.restoreState()

# CREATE STUDENT TABLE

def create_student_table(students):

    styles = getSampleStyleSheet()

    header_style = ParagraphStyle(
        "HeaderStyle",
        parent=styles["Normal"],
        fontName="Helvetica-Bold",
        fontSize=11,
        alignment=TA_CENTER,
    )

    cell_style = ParagraphStyle(
        "CellStyle",
        parent=styles["Normal"],
        fontName="Helvetica",
        fontSize=10,
        alignment=TA_CENTER,
        leading=14,
    )

    # Table headings
    data = [
        [
            Paragraph("Sr. No.", header_style),
            Paragraph("PRN", header_style),
            Paragraph("Student Name", header_style),
            Paragraph("Attendance", header_style),
        ]
    ]

    # Student rows
    for index, student in enumerate(students, start=1):

        data.append([
            Paragraph(str(index), cell_style),

            Paragraph(
                str(student["roll_no"]),
                cell_style
            ),

            Paragraph(
                str(student["name"]),
                cell_style
            ),

            Paragraph(
                f'{student["attendance_percentage"]}%',
                cell_style
            ),
        ])

    # If no students found
    if not students:

        data.append([
            Paragraph("No students found.", cell_style),
            "",
            "",
            "",
        ])

    # A4 width minus left and right margins
    available_width = A4[0] - 20 * mm

    col_widths = [
        available_width * 0.15,
        available_width * 0.19,
        available_width * 0.43,
        available_width * 0.23,
    ]

    table = LongTable(
        data,
        colWidths=col_widths,
        repeatRows=1,
        splitByRow=1,
        hAlign="LEFT",
    )

    table.setStyle(
        TableStyle([

            # Borders
            ("GRID", (0, 0), (-1, -1), 0.8, colors.black),

            # Header
            ("BACKGROUND", (0, 0), (-1, 0), colors.white),
            ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),

            # Header height
            ("TOPPADDING", (0, 0), (-1, 0), 15),
            ("BOTTOMPADDING", (0, 0), (-1, 0), 15),

            # Student row height
            ("TOPPADDING", (0, 1), (-1, -1), 15),
            ("BOTTOMPADDING", (0, 1), (-1, -1), 15),

            # Alignment
            ("ALIGN", (0, 0), (-1, -1), "CENTER"),

        ])
    )

    return table

# MAIN PDF GENERATOR

def generate_attendance_pdf(context):

    buffer = BytesIO()

    page_width, page_height = A4

    # First page frame
    first_frame = Frame(
        10 * mm,
        15 * mm,
        page_width - 20 * mm,
        page_height - 90 * mm,
        leftPadding=0,
        rightPadding=0,
        topPadding=0,
        bottomPadding=0,
        id="first_frame",
    )

    # Subsequent pages frame
    other_frame = Frame(
        10 * mm,
        15 * mm,
        page_width - 20 * mm,
        page_height - 45 * mm,
        leftPadding=0,
        rightPadding=0,
        topPadding=0,
        bottomPadding=0,
        id="other_frame",
    )

    # Create document
    doc = BaseDocTemplate(
        buffer,
        pagesize=A4,
    )

    # Store report details for page headers
    doc.academic_year = context["academic_year"]
    doc.semester = context["semester"]
    doc.department_name = context["department_name"]
    doc.subject_name = context["subject_name"]
    doc.start_date = context["start_date"]
    doc.end_date = context["end_date"]

    # Page templates
    first_template = PageTemplate(
        id="FirstPage",
        frames=first_frame,
        onPage=first_page_header,
    )

    other_template = PageTemplate(
        id="OtherPages",
        frames=other_frame,
        onPage=other_page_header,
    )

    doc.addPageTemplates([
        first_template,
        other_template,
    ])

    # Create table
    student_table = create_student_table(
        context["students"]
    )

    # Story
    story = [
        NextPageTemplate("OtherPages"),
        student_table,
    ]

    # Generate PDF
    doc.build(story)

    pdf = buffer.getvalue()

    buffer.close()

    # print("PDF generated successfully.",pdf)
    return pdf
