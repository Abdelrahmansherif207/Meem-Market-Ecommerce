import type { InfoPage } from "../types";

// Contact details, the site name and the display currency are injected at
// render time from backend settings (`{{phone}}`, `{{email}}`,
// `{{site_name}}`, `{{currency_name}}`). Keep monetary amounts out of this
// file so the storefront never hardcodes a currency.

// All footer page slugs and their content (production-grade)
const pageContents: Record<string, { en: InfoPage; ar: InfoPage }> = {
  "about": {
    en: {
      title: "About {{site_name}}",
      slug: "about",
      sections: [
        { type: "text", title: "Our Story", content: "<p>{{site_name}} offers a comprehensive range of products across cleaning supplies, home essentials, maternity and baby care, personal care, underwear, and more — categories that serve the needs of everyday families in Saudi Arabia.</p><p>We believe that consistent quality and continuous innovation are the foundations for building strong, trust-based relationships with our customers and partners. Our brands are selected to bring reliable, everyday value under one roof.</p>" },
        { type: "image", src: "https://placehold.co/1200x600/123F2E/FFFFFF?text=World+Centers", alt: "World Centers" },
        { type: "text", title: "Why Shop With Us?", content: "<ul><li><strong>Trusted Brands:</strong> A curated selection of local and international brands</li><li><strong>Quality First:</strong> Products chosen with everyday family needs in mind</li><li><strong>Fast Delivery:</strong> Same-day delivery on orders before 12 PM, next-day delivery after, across Saudi Arabia</li><li><strong>Easy Returns:</strong> 14-day return policy for eligible items</li><li><strong>Dedicated Support:</strong> Our customer service team is available daily, 9 AM to 12 AM</li></ul>" },
        { type: "text", title: "Our Vision", content: "<p>To be the first choice for customers in every home by offering trusted brands that meet daily life needs with exceptional quality.</p>" }
      ]
    },
    ar: {
      title: "عن {{site_name}}",
      slug: "about",
      sections: [
        { type: "text", title: "قصتنا", content: "<p>يحرص {{site_name}} على تقديم مجموعة متكاملة من المنتجات التي تغطي شريحة واسعة من القطاعات والمجالات، تشمل مستلزمات النظافة، الأدوات المنزلية، مستلزمات الأمومة والطفولة، منتجات العناية الشخصية، والملابس الداخلية، وغيرها من المجالات الحيوية التي تلامس احتياجات الأسرة اليومية في السعودية.</p><p>نؤمن بأن الجودة المستمرة والابتكار الدائم يشكلان الركيزة الأساسية لبناء علاقات متينة قائمة على الثقة مع عملائنا وشركائنا في النجاح، ونختار علاماتنا التجارية لتقدم قيمة موثوقة تحت سقف واحد.</p>" },
        { type: "image", src: "https://placehold.co/1200x600/123F2E/FFFFFF?text=World+Centers", alt: "عالم المراكز" },
        { type: "text", title: "لماذا تتسوق معنا؟", content: "<ul><li><strong>علامات تجارية موثوقة:</strong> مجموعة منتقاة من العلامات المحلية والعالمية</li><li><strong>الجودة أولاً:</strong> منتجات مختارة لاحتياجات الأسرة اليومية</li><li><strong>توصيل سريع:</strong> توصيل في نفس اليوم للطلبات قبل 12 ظهراً، وفي اليوم التالي بعد ذلك، في جميع مناطق المملكة</li><li><strong>إرجاع سهل:</strong> سياسة إرجاع لمدة 14 يوماً للمنتجات المؤهلة</li><li><strong>دعم مخصص:</strong> فريق خدمة العملاء متاح يومياً من 9 صباحاً حتى 12 منتصف الليل</li></ul>" },
        { type: "text", title: "رؤيتنا", content: "<p>أن نكون الخيار الأول للعملاء في كل منزل من خلال تقديم علامات تجارية موثوقة تلبي احتياجات الحياة اليومية بجودة استثنائية.</p>" }
      ]
    }
  },
  "anti-fraud": {
    en: {
      title: "Anti-Fraud Policy",
      slug: "anti-fraud",
      sections: [
        { type: "text", title: "Our Commitment to Security", content: "<p>{{site_name}} is committed to protecting our customers and our business from fraudulent activities. We employ advanced security measures and verification procedures to detect and prevent fraud.</p><h3>Fraud Prevention Measures</h3><ul><li><strong>Order Verification:</strong> We may verify high-value or suspicious orders via phone call before processing</li><li><strong>Address Verification:</strong> Orders are shipped only to verified addresses matching the billing or registered address</li><li><strong>Payment Security:</strong> All payment transactions are encrypted and processed through secure, PCI-compliant gateways</li><li><strong>Account Monitoring:</strong> Suspicious account activity is monitored and may result in account suspension</li></ul>" },
        { type: "text", title: "Reporting Fraud", content: "<p>If you suspect fraudulent activity on your account or unauthorized use of your payment method, please contact us immediately at <strong>{{phone}}</strong> or email <strong>{{email}}</strong>. We take all reports seriously and will investigate promptly.</p><h3>Consequences of Fraud</h3><p>Fraudulent activities, including but not limited to using stolen payment methods, providing false information, or attempting to deceive our systems, will result in:</p><ul><li>Immediate cancellation of orders</li><li>Permanent account suspension</li><li>Reporting to relevant authorities</li><li>Legal action where applicable</li></ul>" }
      ]
    },
    ar: {
      title: "سياسة مكافحة الاحتيال",
      slug: "anti-fraud",
      sections: [
        { type: "text", title: "التزامنا بالأمان", content: "<p>{{site_name}} ملتزم بحماية عملائنا وأعمالنا من الأنشطة الاحتيالية. نستخدم إجراءات أمنية متقدمة للكشف عن الاحتيال ومنعه.</p><h3>إجراءات منع الاحتيال</h3><ul><li><strong>التحقق من الطلب:</strong> قد نتحقق من الطلبات عالية القيمة عبر الهاتف</li><li><strong>التحقق من العنوان:</strong> يتم الشحن فقط إلى العناوين الموثقة</li><li><strong>أمان الدفع:</strong> جميع معاملات الدفع مشفرة وآمنة</li><li><strong>مراقبة الحساب:</strong> يتم مراقبة النشاط المشبوه</li></ul>" },
        { type: "text", title: "الإبلاغ عن الاحتيال", content: "<p>إذا اشتبهت في وجود نشاط احتيالي على حسابك، يرجى الاتصال بنا فوراً على <strong>{{phone}}</strong>. نأخذ جميع البلاغات على محمل الجد ونتحقق منها فوراً.</p>" }
      ]
    }
  },
  "cash-on-delivery": {
    en: {
      title: "Cash on Delivery",
      slug: "cash-on-delivery",
      sections: [
        { type: "text", title: "What is Cash on Delivery?", content: "<p>Cash on Delivery (COD) is a convenient payment method that allows you to pay for your order in cash when it arrives at your doorstep. No prepayment is required, giving you peace of mind and complete control over your purchase.</p><h3>How It Works</h3><ol><li>Select Cash on Delivery as your payment method at checkout</li><li>Place your order as usual</li><li>Receive your order at your doorstep</li><li>Pay the total amount in cash to the delivery agent</li></ol>" },
        { type: "text", title: "Important Information", content: "<ul><li><strong>Availability:</strong> COD availability depends on your delivery area and is confirmed at checkout.</li><li><strong>Fees:</strong> Any cash-on-delivery fee is shown at checkout before you confirm your order.</li><li><strong>Maximum Order Value:</strong> The cash-on-delivery order limit is shown at checkout. Orders above the limit must be prepaid.</li><li><strong>Order Confirmation:</strong> You may receive a verification call to confirm your order before dispatch.</li></ul>" }
      ]
    },
    ar: {
      title: "الدفع عند الاستلام",
      slug: "cash-on-delivery",
      sections: [
        { type: "text", title: "ما هو الدفع عند الاستلام؟", content: "<p>الدفع عند الاستلام هو طريقة دفع مريحة تسمح لك بدفع قيمة طلبك نقداً عند وصوله إلى باب منزلك. لا حاجة للدفع المسبق، مما يمنحك راحة البال والتحكم الكامل في مشترياتك.</p><h3>كيف يعمل</h3><ol><li>اختر الدفع عند الاستلام كطريقة دفع أثناء إتمام الشراء</li><li>قم بتقديم طلبك كالمعتاد</li><li>استلم طلبك عند باب منزلك</li><li>ادفع المبلغ الإجمالي نقداً لمندوب التوصيل</li></ol>" },
        { type: "text", title: "معلومات مهمة", content: "<ul><li><strong>التوفر:</strong> يعتمد توفر الدفع عند الاستلام على منطقة التوصيل ويُؤكد عند إتمام الطلب</li><li><strong>الرسوم:</strong> تظهر أي رسوم للدفع عند الاستلام عند إتمام الطلب قبل التأكيد</li><li><strong>الحد الأقصى للطلب:</strong> يظهر حد الدفع عند الاستلام عند إتمام الطلب، ويجب الدفع مسبقاً للطلبات التي تتجاوزه</li><li><strong>تأكيد الطلب:</strong> قد تتلقى اتصالاً للتحقق من طلبك قبل الشحن</li></ul>" }
      ]
    }
  },
  "community": {
    en: {
      title: "Community and Society",
      slug: "community",
      sections: [
        { type: "text", title: "Our Community Commitment", content: "<p>At {{site_name}}, we believe in the power of community. We are committed to making a positive impact on the communities we serve in Saudi Arabia through various social initiatives and sustainable practices.</p><h3>Our Initiatives</h3><ul><li><strong>Supporting Local Artisans:</strong> We partner with local artisans and small businesses, providing them with a platform to showcase their products to a wider audience</li><li><strong>Sustainability:</strong> We are working towards reducing our environmental footprint through eco-friendly packaging, waste reduction programs, and responsible sourcing</li><li><strong>Community Education:</strong> We organize workshops and awareness campaigns on home, grocery, and everyday essentials to educate and empower our community</li><li><strong>Charitable Partnerships:</strong> We collaborate with charitable organizations to support those in need, particularly during Ramadan and other special occasions</li></ul>" },
        { type: "text", title: "Join Us", content: "<p>We invite our customers and partners to join us in our community initiatives. Together, we can make a difference. Follow us on social media to stay updated on our latest community projects and events.</p>" }
      ]
    },
    ar: {
      title: "المسؤولية المجتمعية",
      slug: "community",
      sections: [
        { type: "text", title: "التزامنا المجتمعي", content: "<p>في {{site_name}}، نؤمن بقوة المجتمع. نحن ملتزمون بإحداث تأثير إيجابي في المجتمعات التي نخدمها في السعودية من خلال المبادرات الاجتماعية المختلفة والممارسات المستدامة.</p><h3>مبادراتنا</h3><ul><li><strong>دعم الحرفيين المحليين:</strong> نتعاون مع الحرفيين المحليين والشركات الصغيرة لتوفير منصة لعرض منتجاتهم</li><li><strong>الاستدامة:</strong> نعمل على تقليل بصمتنا البيئية من خلال التغليف الصديق للبيئة</li><li><strong>التثقيف المجتمعي:</strong> ننظم ورش عمل وحملات توعوية حول التسوق المنزلي والبقالة والمستلزمات اليومية</li><li><strong>الشراكات الخيرية:</strong> نتعاون مع المنظمات الخيرية لدعم المحتاجين</li></ul>" },
        { type: "text", title: "انضم إلينا", content: "<p>ندعو عملائنا وشركائنا للانضمام إلينا في مبادراتنا المجتمعية. معاً، يمكننا إحداث فرق. تابعونا على وسائل التواصل الاجتماعي للاطلاع على أحدث مشاريعنا المجتمعية.</p>" }
      ]
    }
  },
  "company": {
    en: {
      title: "Our Company",
      slug: "company",
      sections: [
        { type: "text", title: "About {{site_name}}", content: "<p>{{site_name}} is a Saudi retail company offering a wide range of trusted brands that meet everyday needs. Our categories include cleaning supplies, home essentials, maternity and baby care, personal care items, underwear, and more.</p><p>We are rooted in the local market and continue to grow across the Kingdom, building reliable distribution and brand-representation partnerships. Our goal is to bring innovative, everyday products together under one roof.</p>" },
        { type: "text", title: "Our Mission", content: "<p>To provide reliable and innovative products that enhance the quality of life for our customers, while adhering to the highest standards of quality and professionalism in everything we offer.</p>" },
        { type: "text", title: "Our Values", content: "<ul><li><strong>Quality First:</strong> We put product quality and customer safety at the centre of every decision</li><li><strong>Continuous Innovation:</strong> We keep improving our products, services, and operations</li><li><strong>Commitment to Responsibility:</strong> We act responsibly towards our customers, partners, and community</li><li><strong>Transparency and Integrity:</strong> We conduct our business with honesty and respect</li><li><strong>Partnership and Trust:</strong> We build long-term relationships based on reliability and mutual success</li><li><strong>Customer Satisfaction:</strong> We measure success by the experience we deliver to every customer</li></ul>" }
      ]
    },
    ar: {
      title: "شركتنا",
      slug: "company",
      sections: [
        { type: "text", title: "عن {{site_name}}", content: "<p>{{site_name}} شركة سعودية لتجارة التجزئة تقدم مجموعة واسعة من العلامات التجارية الموثوقة التي تلبي احتياجات الحياة اليومية. تشمل فئاتنا مستلزمات النظافة، والأدوات المنزلية، ومستلزمات الأمومة والطفولة، ومنتجات العناية الشخصية، والملابس الداخلية، وغيرها.</p><p>نمتد بجذورنا في السوق المحلي ونسعى نحو آفاق جديدة في مختلف مناطق المملكة، لبناء شراكات موثوقة في التوزيع والتمثيل التجاري. هدفنا أن نجمع المنتجات المبتكرة واليومية تحت سقف واحد.</p>" },
        { type: "text", title: "مهمتنا", content: "<p>تقديم منتجات موثوقة ومبتكرة تعزز جودة حياة عملائنا، مع الالتزام بأعلى معايير الجودة والاحترافية في كل ما نقدمه.</p>" },
        { type: "text", title: "قيمنا", content: "<ul><li><strong>الجودة أولاً:</strong> نضع جودة المنتج وسلامة العميل في مركز كل قرار</li><li><strong>الابتكار المستمر:</strong> نواصل تحسين منتجاتنا وخدماتنا وعملياتنا</li><li><strong>الالتزام بالمسؤولية:</strong> نتصرف بمسؤولية تجاه عملائنا وشركائنا ومجتمعنا</li><li><strong>الشفافية والنزاهة:</strong> نتعامل بشفافية واحترام</li><li><strong>الشراكة وبناء الثقة:</strong> نبني علاقات طويلة الأمد قائمة على الموثوقية والنجاح المشترك</li><li><strong>رضا العملاء:</strong> نقيس نجاحنا بالتجربة التي نقدمها لكل عميل</li></ul>" }
      ]
    }
  },
  "contact": {
    en: {
      title: "Contact Us",
      slug: "contact",
      sections: [
        { type: "text", title: "We Are Here to Help", content: "<p>Have a question, concern, or feedback? We would love to hear from you. Our customer service team is available to assist you with any inquiries.</p><h3>Customer Service</h3><ul><li><strong>Phone:</strong> {{phone}}</li><li><strong>Unified Number:</strong> 0126477786</li><li><strong>Email:</strong> {{email}}</li></ul><h3>Address</h3><p>{{site_name}}<br>Saudi Arabia – Jeddah 22321, Al-Hindawiya District</p>" },
        { type: "image", src: "https://placehold.co/800x400/123F2E/FFFFFF?text=World+Centers+Jeddah", alt: "World Centers location" },
        { type: "text", title: "Working Hours", content: "<p><strong>Customer Service:</strong> Daily, 9:00 AM - 12:00 AM</p><p><strong>Jeddah Showroom:</strong> Daily, 9:00 AM - 12:00 AM</p><p>Emails and online inquiries will be responded to within 24 hours.</p>" }
      ]
    },
    ar: {
      title: "اتصل بنا",
      slug: "contact",
      sections: [
        { type: "text", title: "نحن هنا لمساعدتك", content: "<p>هل لديك سؤال أو استفسار أو ملاحظة؟ يسعدنا سماعك. فريق خدمة العملاء لدينا متاح لمساعدتك.</p><h3>خدمة العملاء</h3><ul><li><strong>الهاتف:</strong> {{phone}}</li><li><strong>الرقم الموحد:</strong> 0126477786</li><li><strong>البريد الإلكتروني:</strong> {{email}}</li></ul><h3>العنوان</h3><p>{{site_name}}<br>السعودية – جدة 22321، حيّ الهنداوية</p>" },
        { type: "image", src: "https://placehold.co/800x400/123F2E/FFFFFF?text=World+Centers+Jeddah", alt: "موقع عالم المراكز" },
        { type: "text", title: "ساعات العمل", content: "<p><strong>خدمة العملاء:</strong> يومياً من 9:00 صباحاً حتى 12:00 منتصف الليل</p><p><strong>معرض جدة:</strong> يومياً من 9:00 صباحاً حتى 12:00 منتصف الليل</p><p>سيتم الرد على رسائل البريد الإلكتروني والاستفسارات الإلكترونية خلال 24 ساعة.</p>" }
      ]
    }
  },
  "disclosure": {
    en: {
      title: "Legal Disclosure",
      slug: "disclosure",
      sections: [
        { type: "text", title: "Company Information", content: "<p>In compliance with Saudi e-commerce regulations, the following information is provided for legal and regulatory purposes.</p><h3>Company Details</h3><ul><li><strong>Legal Name:</strong> &lt;PLACEHOLDER&gt;</li><li><strong>Registered Address:</strong> Saudi Arabia – Jeddah 22321, Al-Hindawiya District</li></ul><h3>Contact Information</h3><ul><li><strong>Phone:</strong> {{phone}}</li><li><strong>Email:</strong> {{email}}</li></ul><h3>Regulatory Compliance</h3><p>{{site_name}} operates in compliance with Saudi consumer protection laws, e-commerce regulations, and data privacy laws. All products sold on our platform meet the applicable quality and safety standards in Saudi Arabia.</p>" }
      ]
    },
    ar: {
      title: "الإفصاح القانوني",
      slug: "disclosure",
      sections: [
        { type: "text", title: "معلومات الشركة", content: "<p>امتثالاً للوائح التجارة الإلكترونية السعودية، يتم توفير المعلومات التالية للأغراض القانونية والتنظيمية.</p><h3>بيانات الشركة</h3><ul><li><strong>الاسم القانوني:</strong> &lt;PLACEHOLDER&gt;</li><li><strong>العنوان المسجل:</strong> السعودية – جدة 22321، حيّ الهنداوية</li></ul><h3>معلومات الاتصال</h3><ul><li><strong>الهاتف:</strong> {{phone}}</li><li><strong>البريد الإلكتروني:</strong> {{email}}</li></ul><h3>الامتثال التنظيمي</h3><p>يعمل {{site_name}} وفق قوانين حماية المستهلك ولوائح التجارة الإلكترونية وحماية البيانات في السعودية، وتستوفي جميع المنتجات المعايير المعمول بها للجودة والسلامة.</p>" }
      ]
    }
  },
  "extended-warranty": {
    en: {
      title: "Extended Warranty Program",
      slug: "extended-warranty",
      sections: [
        { type: "text", title: "Protect Your Purchase", content: "<p>Extend the life of your favorite products with the {{site_name}} Extended Warranty Program. For a small additional fee, you can double or triple the manufacturer's warranty on eligible items, giving you extra peace of mind.</p><h3>Coverage Details</h3><ul><li><strong>Duration:</strong> Choose between 1, 2, or 3 additional years of coverage</li><li><strong>What's Covered:</strong> Manufacturing defects, normal wear and tear, battery degradation (for electronics), and mechanical failures</li><li><strong>What's Not Covered:</strong> Accidental damage, misuse, unauthorized repairs, or loss/theft</li></ul>" },
        { type: "text", title: "How to Purchase", content: "<p>Extended warranty can be added during checkout for eligible products. Simply select the warranty option when adding items to your cart. You will receive a warranty certificate via email within 48 hours of purchase.</p><p>To make a claim, contact our customer service team at <strong>{{phone}}</strong> or email us at {{email}} with your order number and warranty certificate.</p>" }
      ]
    },
    ar: {
      title: "برنامج الضمان الممتد",
      slug: "extended-warranty",
      sections: [
        { type: "text", title: "احم مشترياتك", content: "<p>أطِل عمر منتجاتك المفضلة مع برنامج الضمان الممتد من {{site_name}}. مقابل رسوم إضافية بسيطة، يمكنك مضاعفة الضمان على المنتجات المؤهلة.</p><h3>تفاصيل التغطية</h3><ul><li><strong>المدة:</strong> اختر سنة أو سنتين أو 3 سنوات إضافية</li><li><strong>المشمول:</strong> عيوب التصنيع، التآكل الطبيعي، تدهور البطارية (للإلكترونيات)، الأعطال الميكانيكية</li><li><strong>غير المشمول:</strong> الضرر العرضي، سوء الاستخدام، الإصلاحات غير المصرح بها</li></ul>" },
        { type: "text", title: "كيفية الشراء", content: "<p>يمكن إضافة الضمان الممتد أثناء إتمام الشراء للمنتجات المؤهلة. ستتلقى شهادة الضمان عبر البريد الإلكتروني في غضون 48 ساعة من الشراء.</p><p>لتقديم مطالبة، اتصل بفريق خدمة العملاء على <strong>{{phone}}</strong>.</p>" }
      ]
    }
  },
  "faq": {
    en: {
      title: "Frequently Asked Questions",
      slug: "faq",
      sections: [
        { type: "text", title: "Orders & Payment", content: "<h3>How do I place an order?</h3><p>Simply browse our website, add desired items to your cart, and proceed to checkout. Follow the steps to enter your shipping details and choose a payment method.</p><h3>Can I modify or cancel my order?</h3><p>You can cancel your order within 1 hour of placing it. Modifications may be possible if the order has not yet been processed. Contact our customer service team at {{phone}} for assistance.</p><h3>What payment methods do you accept?</h3><p>The payment methods available to you are shown at checkout and may vary by order and location. All transactions are processed through secure payment gateways.</p><h3>Is my payment information secure?</h3><p>Yes. All transactions are encrypted and processed through secure, PCI DSS compliant payment gateways. Your financial data is never stored on our servers.</p>" },
        { type: "text", title: "Shipping & Delivery", content: "<h3>How long does delivery take?</h3><p>Orders placed before 12:00 PM are delivered the same day; orders placed after 12:00 PM are delivered the next day. Delivery fees depend on your area and are shown before you confirm your order.</p><h3>Do you ship internationally?</h3><p>Currently, we only deliver within Saudi Arabia. We hope to expand internationally in the future.</p><h3>How can I track my order?</h3><p>Once your order is dispatched, you will receive a tracking number via email and SMS. You can also track your order from the \"My Orders\" section in your account.</p>" },
        { type: "text", title: "Returns & Refunds", content: "<h3>Can I return a product?</h3><p>Yes. You can return most products within 14 days of delivery. Please refer to our Returns Policy for detailed information on eligibility and process.</p><h3>How long do refunds take?</h3><p>Refunds are processed within 5-7 business days after we receive the returned item. The refund will be issued to your original payment method.</p>" }
      ]
    },
    ar: {
      title: "الأسئلة الشائعة",
      slug: "faq",
      sections: [
        { type: "text", title: "الطلبات والدفع", content: "<h3>كيف أقدم طلباً؟</h3><p>تصفح موقعنا، أضف المنتجات إلى سلة التسوق، وتابع إلى إتمام الشراء. اتبع الخطوات لإدخال بيانات الشحن واختيار طريقة الدفع.</p><h3>هل يمكنني تعديل أو إلغاء طلبي؟</h3><p>يمكنك إلغاء طلبك خلال ساعة من تقديمه. اتصل بخدمة العملاء على {{phone}} للمساعدة.</p><h3>ما طرق الدفع المتاحة؟</h3><p>تظهر طرق الدفع المتاحة لك عند إتمام الطلب وقد تختلف حسب الطلب والمنطقة. تتم جميع المعاملات عبر بوابات دفع آمنة.</p><h3>هل معلومات الدفع آمنة؟</h3><p>نعم. جميع المعاملات مشفرة وآمنة ومتوافقة مع معايير PCI DSS.</p>" },
        { type: "text", title: "الشحن والتوصيل", content: "<h3>كم تستغرق مدة التوصيل؟</h3><p>تُوصّل الطلبات المقدمة قبل الساعة 12:00 ظهراً في نفس اليوم، والطلبات المقدمة بعد ذلك في اليوم التالي. تعتمد رسوم التوصيل على منطقتك وتظهر قبل تأكيد الطلب.</p><h3>هل تشحنون دولياً؟</h3><p>حالياً، نوصل داخل السعودية فقط.</p><h3>كيف أتتبع طلبي؟</h3><p>ستتلقى رقم تتبع عبر البريد الإلكتروني والرسائل النصية بعد الشحن.</p>" },
        { type: "text", title: "الإرجاع والاسترداد", content: "<h3>هل يمكنني إرجاع منتج؟</h3><p>نعم. يمكنك إرجاع معظم المنتجات خلال 14 يوماً من التوصيل.</p><h3>كم تستغرق المبالغ المستردة؟</h3><p>تتم معالجة المبالغ المستردة في غضون 5-7 أيام عمل بعد استلام المنتج المرتجع.</p>" }
      ]
    }
  },
  "loyalty": {
    en: {
      title: "Loyalty Program",
      slug: "loyalty",
      sections: [
        { type: "text", title: "{{site_name}} Rewards Program", content: "<p>Welcome to {{site_name}} Rewards — our exclusive loyalty program designed to thank you for your continued trust and support. Earn points with every purchase and redeem them for discounts, free products, and exclusive perks.</p><h3>How It Works</h3><ol><li><strong>Sign Up:</strong> Create a free {{site_name}} account and automatically join the rewards program</li><li><strong>Earn Points:</strong> Earn points with every purchase. Bonus points are available on selected products and special promotions</li><li><strong>Redeem:</strong> Redeem points for discounts on future purchases</li></ol>" },
        { type: "text", title: "Membership Tiers", content: "<h3>Silver (0-500 points)</h3><ul><li>Earn points on every purchase</li><li>Birthday bonus: 50 points</li></ul><h3>Gold (501-1500 points)</h3><ul><li>Earn more points on every purchase</li><li>Birthday bonus: 100 points</li><li>Free standard shipping on all orders</li></ul><h3>Platinum (1500+ points)</h3><ul><li>Earn the most points on every purchase</li><li>Birthday bonus: 200 points</li><li>Free express shipping on all orders</li><li>Early access to sales and new collections</li></ul>" }
      ]
    },
    ar: {
      title: "برنامج المكافآت",
      slug: "loyalty",
      sections: [
        { type: "text", title: "برنامج مكافآت {{site_name}}", content: "<p>مرحباً بك في مكافآت {{site_name}} — برنامج الولاء الحصري المصمم لشكرك على ثقتك ودعمك المستمر. اربح نقاطاً مع كل عملية شراء واستبدلها بخصومات ومنتجات مجانية ومزايا حصرية.</p><h3>كيف يعمل</h3><ol><li><strong>التسجيل:</strong> أنشئ حساباً مجاناً في {{site_name}} وانضم تلقائياً</li><li><strong>اكسب النقاط:</strong> اربح نقاطاً مع كل عملية شراء</li><li><strong>الاستبدال:</strong> استبدل نقاطك بخصومات على مشترياتك القادمة</li></ol>" },
        { type: "text", title: "مستويات العضوية", content: "<h3>فضي (0-500 نقطة)</h3><ul><li>اربح نقاطاً مع كل عملية شراء</li><li>مكافأة عيد الميلاد: 50 نقطة</li></ul><h3>ذهبي (501-1500 نقطة)</h3><ul><li>اربح نقاطاً أكثر مع كل عملية شراء</li><li>مكافأة عيد الميلاد: 100 نقطة</li><li>شحن قياسي مجاني</li></ul><h3>بلاتيني (1500+ نقطة)</h3><ul><li>اربح أكبر عدد من النقاط مع كل عملية شراء</li><li>مكافأة عيد الميلاد: 200 نقطة</li><li>شحن سريع مجاني</li><li>وصول مبكر للتخفيضات</li></ul>" }
      ]
    }
  },
  "newsletter": {
    en: {
      title: "Newsletter",
      slug: "newsletter",
      sections: [
        { type: "text", title: "Subscribe to Our Newsletter", content: "<p>Stay up to date with the latest products, exclusive offers, shopping tips, and more. Subscribe to the {{site_name}} newsletter and never miss out on great deals!</p><h3>Benefits of Subscribing</h3><ul><li><strong>Exclusive Discounts:</strong> Receive subscriber-only promo codes and special offers</li><li><strong>Early Access:</strong> Be the first to know about new product launches and flash sales</li><li><strong>Shopping Tips:</strong> Get practical advice on home organization, seasonal offers, and product recommendations</li><li><strong>Personalized Recommendations:</strong> Receive product suggestions tailored to your preferences and purchase history</li></ul><p>You can unsubscribe at any time. We respect your privacy and will never share your email with third parties.</p>" }
      ]
    },
    ar: {
      title: "النشرة البريدية",
      slug: "newsletter",
      sections: [
        { type: "text", title: "اشترك في نشرتنا البريدية", content: "<p>ابق على اطلاع بأحدث المنتجات والعروض الحصرية ونصائح التسوق. اشترك في النشرة البريدية لـ{{site_name}} ولا تفوت العروض الرائعة!</p><h3>مزايا الاشتراك</h3><ul><li><strong>خصومات حصرية:</strong> احصل على رموز ترويجية وعروض خاصة للمشتركين فقط</li><li><strong>وصول مبكر:</strong> كن أول من يعرف عن إطلاق المنتجات الجديدة والتخفيضات السريعة</li><li><strong>نصائح التسوق:</strong> احصل على نصائح عملية حول تنظيم المنزل والعروض الموسمية واختيار المنتجات</li><li><strong>توصيات مخصصة:</strong> اقتراحات منتجات مصممة حسب تفضيلاتك</li></ul><p>يمكنك إلغاء الاشتراك في أي وقت. نحن نحترم خصوصيتك ولن نشارك بريدك الإلكتروني مع أطراف ثالثة.</p>" }
      ]
    }
  },
  "payment": {
    en: {
      title: "Secured Online Payment",
      slug: "payment",
      sections: [
        { type: "text", title: "Payment Methods", content: "<p>We offer secure payment methods for your convenience. The options available for your order are shown at checkout and may vary by order and location.</p><p>All transactions are processed through encrypted connections, and your financial information is never stored on our servers.</p>" },
        { type: "text", title: "Security", content: "<p>At {{site_name}}, we take payment security seriously. Our payment gateway is PCI DSS compliant, ensuring that your payment data is handled according to the highest security standards. We employ advanced encryption, fraud monitoring, and secure tokenization to protect every transaction.</p><p>Your trust is important to us. If you notice any unauthorized transactions, please contact us immediately at <strong>{{phone}}</strong>.</p>" }
      ]
    },
    ar: {
      title: "الدفع الآمن عبر الإنترنت",
      slug: "payment",
      sections: [
        { type: "text", title: "طرق الدفع", content: "<p>نقدم طرق دفع آمنة لراحتك. تظهر الخيارات المتاحة لطلبك عند إتمام الشراء وقد تختلف حسب الطلب والمنطقة.</p><p>تتم جميع المعاملات عبر اتصالات مشفرة، ولا يتم تخزين معلوماتك المالية على خوادمنا.</p>" },
        { type: "text", title: "الأمان", content: "<p>في {{site_name}}، نأخذ أمان الدفع على محمل الجد. بوابة الدفع الخاصة بنا متوافقة مع PCI DSS، مما يضمن معالجة بيانات الدفع حسب أعلى معايير الأمان.</p>" }
      ]
    }
  },
  "privacy": {
    en: {
      title: "Privacy Policy",
      slug: "privacy",
      sections: [
        { type: "text", title: "Introduction", content: "<p>At {{site_name}}, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your personal information when you visit our website or make a purchase. Please read this policy carefully.</p><h3>Information We Collect</h3><p>We may collect the following types of information:</p><ul><li><strong>Personal Information:</strong> Name, email address, phone number, shipping/billing address, and payment information when you place an order</li><li><strong>Account Information:</strong> Username, password, order history, and preferences when you create an account</li><li><strong>Usage Data:</strong> IP address, browser type, device information, pages visited, and browsing behavior</li><li><strong>Cookies:</strong> We use cookies to enhance your browsing experience and analyze website traffic</li></ul><h3>How We Use Your Information</h3><ul><li>Process and fulfill your orders</li><li>Communicate with you about your orders and account</li><li>Send promotional offers and newsletters (with your consent)</li><li>Improve our website and services</li><li>Prevent fraud and ensure security</li><li>Comply with legal obligations</li></ul><h3>Information Sharing</h3><p>We do not sell your personal information to third parties. We may share your information with trusted service providers (such as payment processors and shipping companies) solely for the purpose of fulfilling your order. These partners are contractually obligated to protect your data.</p><h3>Data Security</h3><p>We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. Our security practices include SSL encryption, secure servers, and regular security audits.</p><h3>Your Rights</h3><p>You have the right to access, correct, or delete your personal information at any time. You can manage your preferences through your account settings or contact us for assistance. You may also opt out of marketing communications at any time.</p><h3>Contact</h3><p>If you have questions about this Privacy Policy, please contact us at <strong>{{email}}</strong> or call <strong>{{phone}}</strong>.</p>" }
      ]
    },
    ar: {
      title: "سياسة الخصوصية",
      slug: "privacy",
      sections: [
        { type: "text", title: "مقدمة", content: "<p>في {{site_name}}، نأخذ خصوصيتك على محمل الجد. تشرح سياسة الخصوصية هذه كيف نجمع ونستخدم ونحمي معلوماتك الشخصية عند زيارة موقعنا أو إجراء عملية شراء.</p><h3>المعلومات التي نجمعها</h3><ul><li><strong>المعلومات الشخصية:</strong> الاسم، البريد الإلكتروني، رقم الهاتف، عنوان الشحن، معلومات الدفع</li><li><strong>معلومات الحساب:</strong> اسم المستخدم، كلمة المرور، سجل الطلبات</li><li><strong>بيانات الاستخدام:</strong> عنوان IP، نوع المتصفح، الصفحات التي تمت زيارتها</li><li><strong>ملفات تعريف الارتباط:</strong> نستخدمها لتحسين تجربة التصفح</li></ul><h3>كيف نستخدم معلوماتك</h3><ul><li>معالجة وتنفيذ طلباتك</li><li>التواصل معك بخصوص طلباتك</li><li>إرسال العروض الترويجية (بموافقتك)</li><li>تحسين خدماتنا</li><li>منع الاحتيال</li></ul><h3>أمان البيانات</h3><p>نستخدم تدابير أمنية مناسبة لحماية معلوماتك الشخصية، بما في ذلك تشفير SSL والخوادم الآمنة.</p><h3>حقوقك</h3><p>لديك الحق في الوصول إلى معلوماتك الشخصية أو تصحيحها أو حذفها في أي وقت.</p>" }
      ]
    }
  },
  "returns": {
    en: {
      title: "Returns and Exchanges",
      slug: "returns",
      sections: [
        { type: "text", title: "Return Policy", content: "<p>Customer satisfaction is our top priority. You may return most items within 14 days of delivery for a full refund or exchange.</p><h3>Eligibility</h3><ul><li>Items must be unused and in original packaging with all tags intact</li><li>Return requests must be initiated within 14 calendar days of delivery</li><li>A valid order number is required</li><li>Clearance items and opened personal-care products are final sale</li></ul><h3>Process</h3><ol><li>Contact customer service at <strong>{{phone}}</strong> or via WhatsApp</li><li>Receive a return authorization number and shipping instructions</li><li>Pack the item securely and ship using the provided return label</li><li>Refund processed within 5-7 business days after inspection</li></ol><h3>Refunds</h3><p>Refunds are credited to your original payment method. Original shipping charges are non-refundable. Return shipping is free for defective items.</p>" }
      ]
    },
    ar: {
      title: "الإرجاع والاستبدال",
      slug: "returns",
      sections: [
        { type: "text", title: "سياسة الإرجاع", content: "<p>رضا العملاء هو أولويتنا القصوى. يمكنك إرجاع معظم المنتجات خلال 14 يوماً من التوصيل.</p><h3>الشروط</h3><ul><li>يجب أن تكون المنتجات غير مستخدمة وفي عبواتها الأصلية</li><li>يجب تقديم طلب الإرجاع خلال 14 يوماً</li><li>رقم طلب صالح مطلوب</li></ul><h3>الإجراءات</h3><ol><li>اتصل بخدمة العملاء على {{phone}}</li><li>استلم رقم تصريح الإرجاع</li><li>قم بشحن المنتج</li><li>تتم معالجة المبلغ المسترد خلال 5-7 أيام عمل بعد الفحص</li></ol>" }
      ]
    }
  },
  "service-warranty": {
    en: {
      title: "Service and Warranty",
      slug: "service-warranty",
      sections: [
        { type: "text", title: "Warranty Coverage", content: "<p>All products purchased from {{site_name}} are covered by a comprehensive manufacturer warranty against defects in materials and workmanship. The warranty period and coverage terms vary depending on the product category.</p><ul><li><strong>Electronics and electrical appliances:</strong> Covered by a 1-year manufacturer warranty from the date of purchase</li><li><strong>Home and personal care appliances:</strong> 6-month warranty covering manufacturing defects</li><li><strong>Personal care products:</strong> Guaranteed authentic and sealed. Claims for manufacturing defects accepted within 7 days of delivery</li></ul>" },
        { type: "text", title: "How to Claim", content: "<p>To initiate a warranty claim, please contact our customer service team at <strong>{{phone}}</strong> or via WhatsApp with your order number. Provide a detailed description of the issue and supporting evidence. Our team will evaluate your claim and provide instructions for returning the product if needed. Once the product is received and inspected, we will process the repair, replacement, or refund.</p>" },
        { type: "text", title: "Exclusions", content: "<p>The warranty does not cover normal wear and tear, damage caused by misuse or negligence, accessories such as batteries and cables, or products purchased from unauthorized resellers.</p><p>For any questions regarding warranty coverage, please contact our support team.</p>" }
      ]
    },
    ar: {
      title: "الخدمة والضمان",
      slug: "service-warranty",
      sections: [
        { type: "text", title: "تغطية الضمان", content: "<p>جميع المنتجات المشتراة من {{site_name}} مشمولة بضمان شامل من الشركة المصنعة ضد عيوب المواد والصناعة.</p><ul><li><strong>الإلكترونيات والأجهزة:</strong> ضمان لمدة عام واحد</li><li><strong>الأجهزة المنزلية وأجهزة العناية الشخصية:</strong> ضمان 6 أشهر</li><li><strong>منتجات العناية الشخصية:</strong> مضمونة الأصالة</li></ul>" },
        { type: "text", title: "كيفية المطالبة", content: "<p>اتصل بفريق خدمة العملاء على <strong>{{phone}}</strong> مع رقم طلبك ووصف المشكلة.</p>" },
        { type: "text", title: "استثناءات", content: "<p>لا يغطي الضمان التأكل الطبيعي أو التلف الناتج عن سوء الاستخدام.</p>" }
      ]
    }
  },
  "shipping": {
    en: {
      title: "Shipping and Delivery",
      slug: "shipping",
      sections: [
        { type: "text", title: "Delivery Options", content: "<p>We deliver across Saudi Arabia. Orders placed before 12:00 PM are delivered the same day; orders placed after 12:00 PM are delivered the next day.</p><h3>Delivery Fees</h3><p><strong>Cost:</strong> Delivery fees depend on your area and are shown before you confirm your order.</p><h3>Order Tracking</h3><p>Once your order is dispatched, you can track it from your account or with the tracking link sent after checkout.</p><p>In-store pickup is currently not available.</p>" },
        { type: "text", title: "Order Processing", content: "<p>Orders placed before 12:00 PM on business days are processed and dispatched the same day. Orders placed after 12:00 PM or on weekends/holidays are processed the next business day.</p><p>You will receive a confirmation email with tracking information once your order is dispatched. Delivery times may vary depending on your location and external factors.</p>" }
      ]
    },
    ar: {
      title: "الشحن والتوصيل",
      slug: "shipping",
      sections: [
        { type: "text", title: "خيارات التوصيل", content: "<p>نوصل إلى جميع مناطق السعودية. تُوصّل الطلبات المقدمة قبل الساعة 12:00 ظهراً في نفس اليوم، والطلبات المقدمة بعد ذلك في اليوم التالي.</p><h3>رسوم التوصيل</h3><p><strong>التكلفة:</strong> تعتمد رسوم التوصيل على منطقتك وتظهر قبل تأكيد الطلب.</p><h3>تتبع الطلب</h3><p>بعد شحن طلبك، يمكنك تتبعه من حسابك أو عبر رابط التتبع المرسل بعد إتمام الطلب.</p><p>الاستلام من المتجر غير متاح حالياً.</p>" },
        { type: "text", title: "معالجة الطلبات", content: "<p>يتم شحن الطلبات المقدمة قبل الساعة 12:00 ظهراً في نفس اليوم. ستتلقى بريداً إلكترونياً بمعلومات التتبع بمجرد شحن طلبك.</p>" }
      ]
    }
  },
  "stores": {
    en: {
      title: "Our Stores",
      slug: "stores",
      sections: [
        { type: "text", title: "Visit Our Jeddah Showroom", content: "<p>Visit our Jeddah showroom to experience our products in person. Our team is ready to assist you with product recommendations and everyday shopping.</p><h3>Jeddah – Al-Hindawiya</h3><p><strong>Address:</strong> Saudi Arabia – Jeddah 22321, Al-Hindawiya District<br><strong>Hours:</strong> Daily, 9:00 AM - 12:00 AM</p><p>Online orders are delivered across Saudi Arabia.</p>" }
      ]
    },
    ar: {
      title: "فروعنا",
      slug: "stores",
      sections: [
        { type: "text", title: "زوروا معرضنا في جدة", content: "<p>قم بزيارة معرضنا في جدة لتجربة منتجاتنا شخصياً. فريقنا جاهز لمساعدتك في اختيار ما تحتاجه.</p><h3>جدة – حيّ الهنداوية</h3><p><strong>العنوان:</strong> السعودية – جدة 22321، حيّ الهنداوية<br><strong>المواعيد:</strong> يومياً من 9:00 صباحاً حتى 12:00 منتصف الليل</p><p>يتم توصيل الطلبات الإلكترونية إلى جميع مناطق السعودية.</p>" }
      ]
    }
  },
  "terms": {
    en: {
      title: "Terms and Conditions",
      slug: "terms",
      sections: [
        { type: "text", title: "General Terms", content: "<p>Welcome to {{site_name}}. By accessing and using this website, you agree to comply with and be bound by the following terms and conditions. Please read them carefully before using our services.</p><h3>Use of the Website</h3><p>By using {{site_name}}, you confirm that you are at least 18 years old or are using the website under the supervision of a parent or guardian. You are responsible for maintaining the confidentiality of your account and password.</p><h3>Product Information</h3><p>We strive to display accurate product descriptions, images, and pricing. However, we do not guarantee that product descriptions or other content are error-free, complete, or current. We reserve the right to correct any errors and update information at any time.</p><h3>Pricing</h3><p>All prices are listed in {{currency_name}}. We reserve the right to modify prices at any time. Promotional codes and discounts are subject to specific terms and may not be combined.</p><h3>Order Acceptance</h3><p>We reserve the right to refuse or cancel any order for reasons including but not limited to product availability, pricing errors, or suspected fraud. If we cancel an order, we will issue a full refund.</p>" }
      ]
    },
    ar: {
      title: "الشروط والأحكام",
      slug: "terms",
      sections: [
        { type: "text", title: "الشروط العامة", content: "<p>مرحباً بك في {{site_name}}. باستخدامك لهذا الموقع، فإنك توافق على الالتزام بالشروط والأحكام التالية. يرجى قراءتها بعناية.</p><h3>استخدام الموقع</h3><p>باستخدامك {{site_name}}، فإنك تؤكد أنك تبلغ من العمر 18 عاماً على الأقل. أنت مسؤول عن الحفاظ على سرية حسابك وكلمة المرور الخاصة بك.</p><h3>معلومات المنتج</h3><p>نسعى لعرض أوصاف وصور دقيقة للمنتجات. لا نضمن أن تكون أوصاف المنتجات خالية من الأخطاء. نحتفظ بالحق في تصحيح أي أخطاء.</p><h3>التسعير</h3><p>جميع الأسعار بـ{{currency_name}}. نحتفظ بالحق في تعديل الأسعار في أي وقت.</p><h3>قبول الطلب</h3><p>نحتفظ بالحق في رفض أو إلغاء أي طلب لأسباب تشمل توفر المنتج أو أخطاء التسعير أو الاشتباه في الاحتيال.</p>" }
      ]
    }
  }
};

export function getInfoPageContent(slug: string, locale: string): InfoPage | null {
  const page = pageContents[slug];
  if (!page) return null;
  return locale === "ar" ? page.ar : page.en;
}

export function getAllInfoPageSlugs(): string[] {
  return Object.keys(pageContents);
}
