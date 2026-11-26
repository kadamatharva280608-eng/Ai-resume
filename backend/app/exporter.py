import io
from typing import List
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
from app.models import ResumeContent

def hex_to_rgb(hex_str: str):
    hex_str = hex_str.lstrip('#')
    if len(hex_str) != 6:
        hex_str = "0284C7"
    return tuple(int(hex_str[i:i+2], 16) for i in (0, 2, 4))

def export_to_docx(resume: ResumeContent, template: str = "modern_professional", color_hex: str = "#0284C7") -> bytes:
    doc = Document()
    
    # Page margins
    sections = doc.sections
    for section in sections:
        section.top_margin = Inches(0.6)
        section.bottom_margin = Inches(0.6)
        section.left_margin = Inches(0.65)
        section.right_margin = Inches(0.65)

    r, g, b = hex_to_rgb(color_hex)
    primary_color = RGBColor(r, g, b)
    dark_color = RGBColor(30, 41, 59)
    gray_color = RGBColor(100, 116, 139)

    contact = resume.contact
    name_text = contact.name or "Your Name"

    # Header Name
    p_name = doc.add_paragraph()
    p_name.paragraph_format.space_after = Pt(2)
    p_name.paragraph_format.space_before = Pt(0)
    if template == "minimal_clean":
        p_name.alignment = WD_ALIGN_PARAGRAPH.LEFT
    elif template == "corporate_executive":
        p_name.alignment = WD_ALIGN_PARAGRAPH.CENTER
    else:
        p_name.alignment = WD_ALIGN_PARAGRAPH.LEFT

    run_name = p_name.add_run(name_text)
    run_name.bold = True
    run_name.font.size = Pt(22 if template != "minimal_clean" else 20)
    run_name.font.color.rgb = primary_color if template != "minimal_clean" else dark_color

    # Contact line
    contact_parts = []
    if contact.email: contact_parts.append(contact.email)
    if contact.phone: contact_parts.append(contact.phone)
    if contact.location: contact_parts.append(contact.location)
    if contact.linkedin: contact_parts.append(contact.linkedin)
    if contact.github: contact_parts.append(contact.github)

    if contact_parts:
        p_contact = doc.add_paragraph()
        p_contact.paragraph_format.space_after = Pt(10)
        if template == "corporate_executive":
            p_contact.alignment = WD_ALIGN_PARAGRAPH.CENTER
        run_contact = p_contact.add_run("  •  ".join(contact_parts))
        run_contact.font.size = Pt(9.5)
        run_contact.font.color.rgb = gray_color

    def add_section_heading(title: str):
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(10)
        p.paragraph_format.space_after = Pt(3)
        run = p.add_run(title.upper())
        run.bold = True
        run.font.size = Pt(11)
        run.font.color.rgb = primary_color if template != "minimal_clean" else dark_color
        
        # Add bottom border or line for Modern / Executive
        if template in ["modern_professional", "corporate_executive"]:
            pPr = p._p.get_or_add_pPr()
            pBdr = OxmlElement('w:pBdr')
            bottom = OxmlElement('w:bottom')
            bottom.set(qn('w:val'), 'single')
            bottom.set(qn('w:sz'), '12')
            bottom.set(qn('w:space'), '4')
            bottom.set(qn('w:color'), f"{r:02X}{g:02X}{b:02X}")
            pBdr.append(bottom)
            pPr.append(pBdr)

    # Professional Summary
    summary = resume.professional_summary or resume.career_objective
    if summary:
        add_section_heading("Professional Summary")
        p_sum = doc.add_paragraph()
        p_sum.paragraph_format.space_after = Pt(8)
        run_sum = p_sum.add_run(summary)
        run_sum.font.size = Pt(10)
        run_sum.font.color.rgb = dark_color

    # Skills
    if resume.skills:
        add_section_heading("Skills & Competencies")
        for sc in resume.skills:
            if not sc.skills: continue
            p_sk = doc.add_paragraph()
            p_sk.paragraph_format.space_after = Pt(2)
            run_cat = p_sk.add_run(f"{sc.category}: ")
            run_cat.bold = True
            run_cat.font.size = Pt(9.5)
            run_cat.font.color.rgb = dark_color
            run_items = p_sk.add_run(", ".join(sc.skills))
            run_items.font.size = Pt(9.5)
            run_items.font.color.rgb = dark_color

    # Experience
    if resume.experience:
        add_section_heading("Professional Experience")
        for exp in resume.experience:
            p_role = doc.add_paragraph()
            p_role.paragraph_format.space_before = Pt(4)
            p_role.paragraph_format.space_after = Pt(1)
            
            run_title = p_role.add_run(exp.role)
            run_title.bold = True
            run_title.font.size = Pt(10.5)
            run_title.font.color.rgb = dark_color
            
            if exp.company:
                run_comp = p_role.add_run(f"  |  {exp.company}")
                run_comp.font.size = Pt(10)
                run_comp.font.color.rgb = primary_color
                
            dates = []
            if exp.start_date: dates.append(exp.start_date)
            if exp.end_date: dates.append(exp.end_date)
            elif exp.current: dates.append("Present")
            if dates:
                run_date = p_role.add_run(f"  ({ ' – '.join(dates) })")
                run_date.italic = True
                run_date.font.size = Pt(9)
                run_date.font.color.rgb = gray_color
                
            for bp in exp.bullet_points:
                p_bp = doc.add_paragraph(style='List Bullet')
                p_bp.paragraph_format.space_after = Pt(1)
                p_bp.paragraph_format.space_before = Pt(0)
                run_bp = p_bp.add_run(bp)
                run_bp.font.size = Pt(9.5)
                run_bp.font.color.rgb = dark_color

    # Projects
    if resume.projects:
        add_section_heading("Key Projects")
        for proj in resume.projects:
            p_proj = doc.add_paragraph()
            p_proj.paragraph_format.space_before = Pt(4)
            p_proj.paragraph_format.space_after = Pt(1)
            
            run_pname = p_proj.add_run(proj.title)
            run_pname.bold = True
            run_pname.font.size = Pt(10)
            run_pname.font.color.rgb = dark_color
            
            if proj.technologies:
                run_tech = p_proj.add_run(f"  [{', '.join(proj.technologies)}]")
                run_tech.italic = True
                run_tech.font.size = Pt(9)
                run_tech.font.color.rgb = primary_color
                
            if proj.description:
                p_pdesc = doc.add_paragraph()
                p_pdesc.paragraph_format.space_after = Pt(2)
                run_pdesc = p_pdesc.add_run(proj.description)
                run_pdesc.font.size = Pt(9.5)
                
            for bp in proj.bullet_points:
                p_bp = doc.add_paragraph(style='List Bullet')
                p_bp.paragraph_format.space_after = Pt(1)
                p_bp.paragraph_format.space_before = Pt(0)
                run_bp = p_bp.add_run(bp)
                run_bp.font.size = Pt(9.5)
                run_bp.font.color.rgb = dark_color

    # Education
    if resume.education:
        add_section_heading("Education")
        for edu in resume.education:
            p_edu = doc.add_paragraph()
            p_edu.paragraph_format.space_before = Pt(3)
            p_edu.paragraph_format.space_after = Pt(1)
            
            run_deg = p_edu.add_run(edu.degree)
            run_deg.bold = True
            run_deg.font.size = Pt(10)
            run_deg.font.color.rgb = dark_color
            
            if edu.institution:
                run_inst = p_edu.add_run(f"  |  {edu.institution}")
                run_inst.font.size = Pt(9.5)
                run_inst.font.color.rgb = primary_color
                
            if edu.graduation_year:
                run_yr = p_edu.add_run(f"  ({edu.graduation_year})")
                run_yr.font.size = Pt(9)
                run_yr.font.color.rgb = gray_color
                
            if edu.gpa:
                run_gpa = p_edu.add_run(f"  •  GPA: {edu.gpa}")
                run_gpa.font.size = Pt(9)
                run_gpa.font.color.rgb = gray_color

    output = io.BytesIO()
    doc.save(output)
    return output.getvalue()

def export_to_pdf(resume: ResumeContent, template: str = "modern_professional", color_hex: str = "#0284C7") -> bytes:
    buffer = io.BytesIO()
    doc = SimpleDocTemplate(
        buffer,
        pagesize=letter,
        leftMargin=40,
        rightMargin=40,
        topMargin=36,
        bottomMargin=36
    )

    r, g, b = hex_to_rgb(color_hex)
    primary_c = colors.Color(r/255.0, g/255.0, b/255.0)
    dark_c = colors.Color(30/255.0, 41/255.0, 59/255.0)
    gray_c = colors.Color(100/255.0, 116/255.0, 139/255.0)

    styles = getSampleStyleSheet()
    
    title_style = ParagraphStyle(
        'ResumeTitle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=20,
        leading=24,
        textColor=primary_c if template != "minimal_clean" else dark_c,
        alignment=1 if template == "corporate_executive" else 0,
        spaceAfter=3
    )

    contact_style = ParagraphStyle(
        'ResumeContact',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=12,
        textColor=gray_c,
        alignment=1 if template == "corporate_executive" else 0,
        spaceAfter=10
    )

    section_heading = ParagraphStyle(
        'ResumeSection',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=11,
        leading=14,
        textColor=primary_c if template != "minimal_clean" else dark_c,
        spaceBefore=8,
        spaceAfter=3
    )

    body_style = ParagraphStyle(
        'ResumeBody',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9.5,
        leading=13,
        textColor=dark_c,
        spaceAfter=4
    )

    bullet_style = ParagraphStyle(
        'ResumeBullet',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=12,
        textColor=dark_c,
        leftIndent=14,
        spaceAfter=2
    )

    elements = []

    # Name & Contact
    name = resume.contact.name or "Your Name"
    elements.append(Paragraph(name, title_style))

    contact_parts = []
    if resume.contact.email: contact_parts.append(resume.contact.email)
    if resume.contact.phone: contact_parts.append(resume.contact.phone)
    if resume.contact.location: contact_parts.append(resume.contact.location)
    if resume.contact.linkedin: contact_parts.append(resume.contact.linkedin)
    if resume.contact.github: contact_parts.append(resume.contact.github)

    if contact_parts:
        elements.append(Paragraph(" &nbsp;•&nbsp; ".join(contact_parts), contact_style))

    def add_pdf_section(title: str):
        elements.append(Paragraph(title.upper(), section_heading))
        if template in ["modern_professional", "corporate_executive"]:
            elements.append(HRFlowable(width="100%", thickness=1, color=primary_c, spaceAfter=5, spaceBefore=1))
        else:
            elements.append(Spacer(1, 3))

    # Summary
    summary = resume.professional_summary or resume.career_objective
    if summary:
        add_pdf_section("Professional Summary")
        elements.append(Paragraph(summary, body_style))

    # Skills
    if resume.skills:
        add_pdf_section("Skills & Competencies")
        for sc in resume.skills:
            if not sc.skills: continue
            text = f"<b>{sc.category}:</b> {', '.join(sc.skills)}"
            elements.append(Paragraph(text, body_style))

    # Experience
    if resume.experience:
        add_pdf_section("Professional Experience")
        for exp in resume.experience:
            dates = []
            if exp.start_date: dates.append(exp.start_date)
            if exp.end_date: dates.append(exp.end_date)
            elif exp.current: dates.append("Present")
            date_str = f" ({' – '.join(dates)})" if dates else ""
            
            comp_str = f" | {exp.company}" if exp.company else ""
            header = f"<b>{exp.role}</b>{comp_str} <font color='#64748b'>{date_str}</font>"
            elements.append(Paragraph(header, body_style))
            
            for bp in exp.bullet_points:
                elements.append(Paragraph(f"• {bp}", bullet_style))
            elements.append(Spacer(1, 4))

    # Projects
    if resume.projects:
        add_pdf_section("Key Projects")
        for proj in resume.projects:
            tech_str = f" <font color='{color_hex}'>[{', '.join(proj.technologies)}]</font>" if proj.technologies else ""
            header = f"<b>{proj.title}</b>{tech_str}"
            elements.append(Paragraph(header, body_style))
            if proj.description:
                elements.append(Paragraph(proj.description, body_style))
            for bp in proj.bullet_points:
                elements.append(Paragraph(f"• {bp}", bullet_style))
            elements.append(Spacer(1, 4))

    # Education
    if resume.education:
        add_pdf_section("Education")
        for edu in resume.education:
            inst_str = f" | {edu.institution}" if edu.institution else ""
            yr_str = f" ({edu.graduation_year})" if edu.graduation_year else ""
            gpa_str = f" • GPA: {edu.gpa}" if edu.gpa else ""
            elements.append(Paragraph(f"<b>{edu.degree}</b>{inst_str} <font color='#64748b'>{yr_str}{gpa_str}</font>", body_style))

    doc.build(elements)
    return buffer.getvalue()
