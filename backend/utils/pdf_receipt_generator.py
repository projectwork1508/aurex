"""
PDF Invoice & Receipt Generator for Aurex Trading Private Limited
Generates professional, elegant PDF tax invoices with company branding
"""

from reportlab.lib.pagesizes import letter, A4
from reportlab.lib.units import inch, cm
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Table, TableStyle, Paragraph, Spacer, Image
from reportlab.pdfgen import canvas
from reportlab.lib.enums import TA_CENTER, TA_RIGHT, TA_LEFT
from io import BytesIO
from datetime import datetime
import pytz


class ReceiptPDFGenerator:
    """Generate professional PDF tax invoices for orders"""
    
    def __init__(self, order):
        self.order = order
        self.buffer = BytesIO()
        self.width, self.height = letter
        self.styles = getSampleStyleSheet()
        self._setup_custom_styles()
    
    def _convert_to_ist(self, dt):
        """
        Convert UTC datetime to IST (Indian Standard Time)
        IST is UTC+5:30 (Asia/Kolkata)
        """
        if dt is None:
            return None
        
        try:
            utc_tz = pytz.UTC
            ist_tz = pytz.timezone('Asia/Kolkata')
            
            if dt.tzinfo is None:
                dt = utc_tz.localize(dt)
            
            ist_datetime = dt.astimezone(ist_tz)
            return ist_datetime
        except Exception as e:
            print(f"Error converting datetime to IST: {e}")
            return dt
    
    def _setup_custom_styles(self):
        """Setup custom paragraph styles for Aurex invoice"""
        self.styles.add(ParagraphStyle(
            name='CompanyName',
            parent=self.styles['Heading1'],
            fontSize=20,
            textColor=colors.HexColor('#0f172a'),
            spaceAfter=4,
            alignment=TA_CENTER,
            fontName='Helvetica-Bold'
        ))
        
        self.styles.add(ParagraphStyle(
            name='ReceiptTitle',
            parent=self.styles['Heading2'],
            fontSize=15,
            textColor=colors.HexColor('#0f172a'),
            spaceAfter=6,
            alignment=TA_CENTER,
            fontName='Helvetica-Bold'
        ))
        
        self.styles.add(ParagraphStyle(
            name='SectionHeader',
            parent=self.styles['Heading3'],
            fontSize=10,
            textColor=colors.HexColor('#a7732e'),
            spaceAfter=3,
            spaceBefore=6,
            fontName='Helvetica-Bold'
        ))
        
        self.styles.add(ParagraphStyle(
            name='InfoText',
            parent=self.styles['Normal'],
            fontSize=8.5,
            textColor=colors.HexColor('#334155'),
            spaceAfter=2
        ))
        
        self.styles.add(ParagraphStyle(
            name='SmallText',
            parent=self.styles['Normal'],
            fontSize=7.5,
            textColor=colors.HexColor('#64748b'),
            alignment=TA_CENTER
        ))
    
    def _draw_header(self, canvas_obj, doc):
        """Draw executive header with Aurex Trading branding"""
        canvas_obj.saveState()
        
        # Deep luxury slate header bar
        header_height = 1.35 * inch
        canvas_obj.setFillColor(colors.HexColor('#0f172a'))
        canvas_obj.rect(0, self.height - header_height, self.width, header_height, fill=True, stroke=False)
        
        # Gold accent bar below header
        canvas_obj.setFillColor(colors.HexColor('#bd893c'))
        canvas_obj.rect(0, self.height - header_height - 3, self.width, 3, fill=True, stroke=False)
        
        # Company Name
        canvas_obj.setFillColor(colors.white)
        canvas_obj.setFont('Helvetica-Bold', 18)
        canvas_obj.drawCentredString(self.width / 2, self.height - 0.38 * inch, 
                                     "AUREX TRADING PRIVATE LIMITED")
        
        # Registered Address
        canvas_obj.setFillColor(colors.HexColor('#cbd5e1'))
        canvas_obj.setFont('Helvetica', 7.8)
        canvas_obj.drawCentredString(
            self.width / 2, self.height - 0.58 * inch, 
            "Building No./Flat No.: GALI NO.01, Road/Street: KAKROI ROAD, Locality/Sub Locality: MAYAPURI, COLONY"
        )
        canvas_obj.drawCentredString(
            self.width / 2, self.height - 0.74 * inch, 
            "City/Town/Village: Rai Industrial Area District: Sonipat State: Haryana PIN Code: 131001"
        )
        
        # Contact info - Email included, mobile kept blank as requested
        canvas_obj.setFillColor(colors.HexColor('#fde68a'))
        canvas_obj.setFont('Helvetica-Bold', 8)
        canvas_obj.drawCentredString(
            self.width / 2, self.height - 0.94 * inch, 
            "Email: aurextrading81@gmail.com  |  Phone: "
        )

        canvas_obj.restoreState()
    
    def _draw_footer(self, canvas_obj, doc):
        """Draw footer on each page"""
        canvas_obj.saveState()
        
        # Gold accent line
        canvas_obj.setStrokeColor(colors.HexColor('#e2e8f0'))
        canvas_obj.setLineWidth(0.75)
        canvas_obj.line(0.6 * inch, 0.65 * inch, self.width - 0.6 * inch, 0.65 * inch)
        
        # Footer text
        canvas_obj.setFont('Helvetica', 8)
        canvas_obj.setFillColor(colors.HexColor('#64748b'))
        canvas_obj.drawCentredString(
            self.width / 2, 0.48 * inch, 
            "Thank you for shopping with Aurex Trading Private Limited! This is a computer-generated tax invoice."
        )
        canvas_obj.drawCentredString(
            self.width / 2, 0.34 * inch, 
            "For customer support and order queries, please write to aurextrading81@gmail.com"
        )
        
        canvas_obj.restoreState()
    
    def _create_order_info_table(self):
        """Create order information table"""
        order_date_ist = self._convert_to_ist(self.order.created_at)
        order_date_str = order_date_ist.strftime('%B %d, %Y %I:%M %p IST') if order_date_ist else 'N/A'
        
        data = [
            ['Invoice / Order #:', self.order.order_number, 
             'Receipt Number:', self.order.receipt_number],
            ['Date & Time:', order_date_str, 
             'Payment Mode:', self.order.payment_method.upper()]
        ]
        
        # Add PayU transaction details if available
        if self.order.payment_method == 'payu' and self.order.payu_mihpayid:
            data.append(['Transaction ID:', self.order.payu_mihpayid, '', ''])
        
        # Add payment details (UTR, Ref No, Bank Ref)
        if self.order.payment_details:
            pd = self.order.payment_details
            if self.order.payment_method == 'payu' and pd.payu_bank_ref_num:
                data.append(['Bank Ref:', pd.payu_bank_ref_num, '', ''])
            if pd.utr:
                data.append(['UTR #:', pd.utr, '', ''])
            if pd.ref_no:
                data.append(['Ref No:', pd.ref_no, '', ''])
        
        table = Table(data, colWidths=[1.4 * inch, 2.25 * inch, 1.35 * inch, 2.2 * inch])
        table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (0, -1), colors.HexColor('#f8fafc')),
            ('BACKGROUND', (2, 0), (2, -1), colors.HexColor('#f8fafc')),
            ('TEXTCOLOR', (0, 0), (-1, -1), colors.HexColor('#1e293b')),
            ('ALIGN', (0, 0), (0, -1), 'RIGHT'),
            ('ALIGN', (2, 0), (2, -1), 'RIGHT'),
            ('FONTNAME', (0, 0), (0, -1), 'Helvetica-Bold'),
            ('FONTNAME', (2, 0), (2, -1), 'Helvetica-Bold'),
            ('FONTNAME', (1, 0), (1, -1), 'Helvetica'),
            ('FONTNAME', (3, 0), (3, -1), 'Helvetica'),
            ('FONTSIZE', (0, 0), (-1, -1), 8),
            ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#e2e8f0')),
            ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
            ('TOPPADDING', (0, 0), (-1, -1), 4),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
            ('LEFTPADDING', (0, 0), (-1, -1), 6),
            ('RIGHTPADDING', (0, 0), (-1, -1), 6),
        ]))
        
        return table
    
    def _create_customer_info_section(self):
        """Create customer and billing information section"""
        elements = []
        elements.append(Paragraph("Customer Details", self.styles['SectionHeader']))
        
        if self.order.user:
            phone_display = (self.order.user.phone or 'N/A')[:10] if self.order.user.phone else 'N/A'
            
            customer_data = [
                ['Customer Name:', self.order.user.name or 'N/A', 
                 'Email:', self.order.user.email or 'N/A'],
                ['Contact Phone:', phone_display,
                 '', '']
            ]
            
            customer_table = Table(customer_data, colWidths=[1.2 * inch, 2.45 * inch, 1.2 * inch, 2.35 * inch])
            customer_table.setStyle(TableStyle([
                ('BACKGROUND', (0, 0), (0, -1), colors.HexColor('#f8fafc')),
                ('BACKGROUND', (2, 0), (2, -1), colors.HexColor('#f8fafc')),
                ('TEXTCOLOR', (0, 0), (-1, -1), colors.HexColor('#1e293b')),
                ('ALIGN', (0, 0), (0, -1), 'RIGHT'),
                ('ALIGN', (2, 0), (2, -1), 'RIGHT'),
                ('FONTNAME', (0, 0), (0, -1), 'Helvetica-Bold'),
                ('FONTNAME', (2, 0), (2, -1), 'Helvetica-Bold'),
                ('FONTNAME', (1, 0), (1, -1), 'Helvetica'),
                ('FONTNAME', (3, 0), (3, -1), 'Helvetica'),
                ('FONTSIZE', (0, 0), (-1, -1), 8),
                ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#e2e8f0')),
                ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
                ('TOPPADDING', (0, 0), (-1, -1), 4),
                ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
                ('LEFTPADDING', (0, 0), (-1, -1), 6),
                ('RIGHTPADDING', (0, 0), (-1, -1), 6),
            ]))
            
            elements.append(customer_table)
        
        return elements
    
    def _create_shipping_info_section(self):
        """Create shipping destination section"""
        elements = []
        elements.append(Paragraph("Shipping Address", self.styles['SectionHeader']))
        
        if self.order.address:
            is_auto_generated = (
                self.order.address.address_line1 == 'Auto-generated address' or
                self.order.address.city == 'Not specified' or
                self.order.address.pincode == '000000'
            )
            
            if is_auto_generated:
                shipping_data = [
                    ['Recipient:', '', 'Contact:', ''],
                    ['Address:', '', '', ''],
                    ['City / State:', '', 'PIN Code:', '']
                ]
            else:
                address_line = self.order.address.address_line1
                if self.order.address.address_line2:
                    address_line += f", {self.order.address.address_line2}"
                
                shipping_data = [
                    ['Recipient:', self.order.address.full_name or 'N/A', 
                     'Contact:', (self.order.address.phone or 'N/A')[:10] if self.order.address.phone else 'N/A'],
                    ['Address:', address_line, '', ''],
                    ['City / State:', f"{self.order.address.city or 'N/A'}, {self.order.address.state or 'N/A'}", 
                     'PIN Code:', self.order.address.pincode or 'N/A']
                ]
            
            shipping_table = Table(shipping_data, colWidths=[1.2 * inch, 2.45 * inch, 1.2 * inch, 2.35 * inch])
            shipping_table.setStyle(TableStyle([
                ('BACKGROUND', (0, 0), (0, -1), colors.HexColor('#f8fafc')),
                ('BACKGROUND', (2, 0), (2, -1), colors.HexColor('#f8fafc')),
                ('TEXTCOLOR', (0, 0), (-1, -1), colors.HexColor('#1e293b')),
                ('ALIGN', (0, 0), (0, -1), 'RIGHT'),
                ('ALIGN', (2, 0), (2, -1), 'RIGHT'),
                ('FONTNAME', (0, 0), (0, -1), 'Helvetica-Bold'),
                ('FONTNAME', (2, 0), (2, -1), 'Helvetica-Bold'),
                ('FONTNAME', (1, 0), (1, -1), 'Helvetica'),
                ('FONTNAME', (3, 0), (3, -1), 'Helvetica'),
                ('FONTSIZE', (0, 0), (-1, -1), 8),
                ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#e2e8f0')),
                ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
                ('TOPPADDING', (0, 0), (-1, -1), 4),
                ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
                ('LEFTPADDING', (0, 0), (-1, -1), 6),
                ('RIGHTPADDING', (0, 0), (-1, -1), 6),
            ]))
            
            elements.append(shipping_table)
        
        return elements
    
    def _create_items_table(self):
        """Create order items table with clean luxury typography"""
        data = [['Item Description', 'SKU', 'Qty', 'Unit Price', 'Amount']]
        
        for item in self.order.order_items:
            product_name = 'Authentic Product'
            sku = 'N/A'
            
            if item.product:
                product_name = item.product.title
                sku = item.product.sku if hasattr(item.product, 'sku') and item.product.sku else 'N/A'
            
            if item.size or item.color:
                details = []
                if item.size:
                    details.append(f"Size: {item.size}")
                if item.color:
                    details.append(f"Color: {item.color}")
                product_name += f"<br/><font size=6.5 color='#64748b'>{', '.join(details)}</font>"
            
            data.append([
                Paragraph(product_name, self.styles['InfoText']),
                sku,
                str(item.quantity),
                f"Rs. {item.price:.2f}",
                f"Rs. {(item.price * item.quantity):.2f}"
            ])
        
        table = Table(data, colWidths=[3.0 * inch, 0.9 * inch, 0.6 * inch, 1.1 * inch, 1.1 * inch])
        table.setStyle(TableStyle([
            # Modern Navy / Slate Header Row
            ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#0f172a')),
            ('TEXTCOLOR', (0, 0), (-1, 0), colors.white),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, 0), 8.5),
            ('ALIGN', (0, 0), (-1, 0), 'CENTER'),
            
            # Data Rows
            ('BACKGROUND', (0, 1), (-1, -1), colors.white),
            ('TEXTCOLOR', (0, 1), (-1, -1), colors.HexColor('#334155')),
            ('FONTNAME', (0, 1), (-1, -1), 'Helvetica'),
            ('FONTSIZE', (0, 1), (-1, -1), 8),
            ('ALIGN', (1, 1), (1, -1), 'CENTER'),
            ('ALIGN', (2, 1), (2, -1), 'CENTER'),
            ('ALIGN', (3, 1), (3, -1), 'RIGHT'),
            ('ALIGN', (4, 1), (4, -1), 'RIGHT'),
            
            # Grid
            ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#e2e8f0')),
            ('LINEBELOW', (0, 0), (-1, 0), 2, colors.HexColor('#bd893c')),
            
            # Padding
            ('TOPPADDING', (0, 0), (-1, -1), 4),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
            ('LEFTPADDING', (0, 0), (-1, -1), 6),
            ('RIGHTPADDING', (0, 0), (-1, -1), 6),
            
            # Alternating Rows
            ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, colors.HexColor('#faf8f5')]),
        ]))
        
        return table
    
    def _create_totals_table(self):
        """Create order totals calculation table"""
        subtotal = sum(item.price * item.quantity for item in self.order.order_items)
        shipping = 0.00  # Free shipping
        
        data = [
            ['Subtotal (Incl. taxes):', f"Rs. {subtotal:.2f}"],
            ['Shipping & Handling:', f"Rs. {shipping:.2f} (FREE)"],
            ['', ''],
            ['Net Payable Amount:', f"Rs. {self.order.total_amount:.2f}"]
        ]
        
        table = Table(data, colWidths=[5.3 * inch, 1.4 * inch])
        table.setStyle(TableStyle([
            ('ALIGN', (0, 0), (-1, -1), 'RIGHT'),
            ('FONTNAME', (0, 0), (0, 1), 'Helvetica'),
            ('FONTNAME', (1, 0), (1, 1), 'Helvetica'),
            ('FONTSIZE', (0, 0), (-1, 1), 9),
            ('TEXTCOLOR', (0, 0), (-1, 1), colors.HexColor('#475569')),
            
            # Total row
            ('FONTNAME', (0, 3), (-1, 3), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 3), (-1, 3), 11),
            ('TEXTCOLOR', (0, 3), (-1, 3), colors.HexColor('#0f172a')),
            ('LINEABOVE', (0, 3), (-1, 3), 1.5, colors.HexColor('#bd893c')),
            
            ('TOPPADDING', (0, 0), (-1, -1), 4),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
        ]))
        
        return table
    
    def generate(self):
        """Generate the complete PDF document"""
        doc = SimpleDocTemplate(
            self.buffer,
            pagesize=letter,
            rightMargin=0.55 * inch,
            leftMargin=0.55 * inch,
            topMargin=1.35 * inch,
            bottomMargin=0.75 * inch
        )
        
        story = []
        
        # Invoice Title
        story.append(Paragraph("TAX INVOICE / ORDER RECEIPT", self.styles['ReceiptTitle']))
        story.append(Spacer(1, 0.08 * inch))
        
        # Order info
        story.append(self._create_order_info_table())
        story.append(Spacer(1, 0.08 * inch))
        
        # Customer info
        story.extend(self._create_customer_info_section())
        story.append(Spacer(1, 0.08 * inch))
        
        # Shipping info
        story.extend(self._create_shipping_info_section())
        story.append(Spacer(1, 0.08 * inch))
        
        # Items table
        story.append(Paragraph("Ordered Items Summary", self.styles['SectionHeader']))
        story.append(self._create_items_table())
        story.append(Spacer(1, 0.08 * inch))
        
        # Totals
        story.append(self._create_totals_table())
        story.append(Spacer(1, 0.12 * inch))
        
        # Payment Status Badge Box
        if self.order.payment_method == 'cod':
            payment_text = "<b>Payment Status:</b> Cash on Delivery (COD) - Amount to be collected upon doorstep delivery."
        else:
            payment_text = f"<b>Payment Status:</b> Confirmed & Verified ({self.order.payment_status.upper()}) via {self.order.payment_method.upper()}"
        
        payment_para = Paragraph(payment_text, self.styles['InfoText'])
        payment_data = [[payment_para]]
        payment_table = Table(payment_data, colWidths=[6.7 * inch])
        payment_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor('#fbf8f3')),
            ('TEXTCOLOR', (0, 0), (-1, -1), colors.HexColor('#6e4722')),
            ('GRID', (0, 0), (-1, -1), 1, colors.HexColor('#dfc392')),
            ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
            ('TOPPADDING', (0, 0), (-1, -1), 5),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
            ('LEFTPADDING', (0, 0), (-1, -1), 8),
            ('RIGHTPADDING', (0, 0), (-1, -1), 8),
        ]))
        story.append(payment_table)
        
        doc.build(story, onFirstPage=self._draw_header, onLaterPages=self._draw_header)
        
        self.buffer.seek(0)
        return self.buffer


def generate_receipt_pdf(order):
    """
    Generate PDF receipt/invoice for an order
    
    Args:
        order: Order object with related details
        
    Returns:
        BytesIO buffer containing the PDF
    """
    generator = ReceiptPDFGenerator(order)
    return generator.generate()
