import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

type SeedPost = {
  slug: string
  title: string
  category: string
  excerpt: string
  content: string
  createdAt: Date
}

const posts: SeedPost[] = [
  {
    slug: 'fatty-liver-explained-causes-symptoms-and-treatment',
    title: 'Fatty Liver Explained: Causes, Symptoms and Treatment',
    category: 'health-tip',
    excerpt:
      'Fatty liver is becoming increasingly common. Even young and non-alcoholic people are now affected by this condition.',
    content:
      `Fatty liver is now-a-days becoming more and more common. Even the young and non-alcoholic population is suffering from this disease.

Fatty liver (hepatic steatosis) is the build-up of excess fat in liver cells. It is broadly divided into alcoholic fatty liver disease and non-alcoholic fatty liver disease (NAFLD / MASLD), the latter being strongly linked to obesity, diabetes, high cholesterol and a sedentary lifestyle.

Common causes:
- Obesity and rapid weight gain
- Type 2 diabetes and insulin resistance
- High cholesterol and triglycerides
- Excess alcohol intake
- Sedentary lifestyle and poor diet

Symptoms: Early fatty liver is often silent. As it progresses some patients notice fatigue, discomfort or a dull ache in the upper-right abdomen, and a general feeling of being unwell. Advanced disease can progress to inflammation (steatohepatitis), fibrosis and even cirrhosis.

Treatment: The cornerstone of treatment is lifestyle change — gradual weight loss, a balanced diet low in refined sugar and saturated fat, regular exercise, and tight control of diabetes and cholesterol. Avoiding alcohol is essential. Regular monitoring, and where indicated a FibroScan to assess liver stiffness, helps track progress.

If you have risk factors, an early evaluation can prevent long-term liver damage. Book a consultation for a complete liver assessment.`,
    createdAt: new Date('2021-04-11'),
  },
  {
    slug: 'ibs-food-diet-guide',
    title: 'IBS Food Diet Guide',
    category: 'health-tip',
    excerpt:
      'IBS patients should take care of their diet, follow the directions given by their doctor, and take their medicines regularly.',
    content:
      `IBS patients should take care of their diet. They must abide by the directions given by their doctor and take their medicines regularly.

Irritable Bowel Syndrome (IBS) is a common functional disorder of the gut that causes abdominal pain, bloating, and changes in bowel habits (constipation, diarrhoea, or both). While there is no single cure, the right diet and habits can greatly reduce symptoms.

Helpful dietary tips:
- Eat at regular times and do not skip meals.
- Increase soluble fibre gradually (oats, psyllium) if constipation is the main problem.
- Stay well hydrated and limit caffeine, fizzy drinks and alcohol.
- Identify and limit trigger foods — many patients benefit from a low-FODMAP approach under guidance.
- Reduce very fatty and spicy foods, which can worsen cramping.

Lifestyle also matters: regular exercise, stress management and adequate sleep all improve gut symptoms. Medicines prescribed by your doctor should be taken regularly as advised.

If symptoms are persistent, or if you notice alarm features such as weight loss, bleeding or anaemia, a proper evaluation is important to rule out other conditions.`,
    createdAt: new Date('2018-03-17'),
  },
  {
    slug: 'diseases-of-gi-system',
    title: 'Diseases of the GI System',
    category: 'health-tip',
    excerpt:
      'An overview of common diseases affecting the gastrointestinal system, from the esophagus to the colon.',
    content:
      `The gastrointestinal (GI) system runs from the mouth to the anus and includes the esophagus, stomach, small intestine, large intestine (colon), along with the liver, gallbladder and pancreas. Disease can affect any part of this tract.

Common GI conditions include:
- Acid reflux (GERD) and peptic ulcers
- Gallstones and gallbladder disease
- Liver diseases such as fatty liver, hepatitis and cirrhosis
- Pancreatitis and pancreatic disorders
- Inflammatory bowel disease (Crohn's disease, ulcerative colitis)
- Irritable bowel syndrome
- GI cancers (stomach, colon, esophagus, pancreas)

Warning signs that need attention: persistent abdominal pain, difficulty swallowing, unexplained weight loss, blood in stool or vomit, jaundice, or a long-standing change in bowel habit.

Many GI diseases can be diagnosed accurately with endoscopy, colonoscopy and imaging, and treated effectively — including with minimally invasive (laparoscopic) surgery where required. Early evaluation leads to better outcomes.`,
    createdAt: new Date('2018-02-23'),
  },
  {
    slug: 'protect-your-liver-advanced-masld-fibroscan-care',
    title: 'Protect Your Liver: Advanced MASLD & FibroScan Care',
    category: 'press-release',
    excerpt:
      'Advanced evaluation and care for MASLD (metabolic fatty liver disease) using FibroScan technology.',
    content:
      `Protect your liver with advanced MASLD (Metabolic dysfunction-Associated Steatotic Liver Disease) evaluation and FibroScan care.

FibroScan is a quick, painless, non-invasive test that measures liver stiffness and fat content. It helps detect fibrosis and fatty liver at an early stage — before symptoms appear — so that timely lifestyle and medical interventions can prevent progression to cirrhosis.

Patients with diabetes, obesity, high cholesterol or a family history of liver disease benefit most from periodic liver assessment. Get your liver evaluated and take charge of your metabolic health.`,
    createdAt: new Date('2026-03-03'),
  },
  {
    slug: 'free-liver-evaluation-camp-2026',
    title: 'Free Liver Evaluation Camp 2026',
    category: 'press-release',
    excerpt: 'A free liver evaluation camp offering screening and expert consultation.',
    content:
      `A Free Liver Evaluation Camp was organised in 2026 to raise awareness about liver health and to offer free screening to the community.

The camp included liver health checks, guidance on fatty liver and metabolic health, and expert consultation with Dr. Disha Syal. Such initiatives aim to make early liver evaluation accessible to everyone, regardless of financial constraints.`,
    createdAt: new Date('2026-03-03'),
  },
  {
    slug: 'cmes-2025',
    title: "CME's 2025",
    category: 'press-release',
    excerpt: 'Continuing Medical Education (CME) activities and academic participation in 2025.',
    content:
      `Continuing Medical Education (CME) programmes form an important part of academic life. In 2025, Dr. Disha Syal participated in and contributed to CME activities, sharing expertise in gastrointestinal and laparoscopic surgery with the wider medical community.

These academic engagements help keep clinical practice aligned with the latest evidence and advances in GI surgery and endoscopy.`,
    createdAt: new Date('2026-03-03'),
  },
  {
    slug: 'dr-disha-syal-chairperson-ima-jalandhar-acute-pancreatitis',
    title: 'Dr. Disha Syal as Chairperson at First Clinical Meet, IMA Jalandhar — Acute Pancreatitis',
    category: 'press-release',
    excerpt:
      'Dr. Disha Syal served as Chairperson at the First Clinical Meet of IMA Jalandhar on the topic of Acute Pancreatitis.',
    content:
      `Dr. Disha Syal served as Chairperson at the First Clinical Meet of the Indian Medical Association (IMA), Jalandhar, on the topic of Acute Pancreatitis.

The session brought together clinicians to discuss the diagnosis, severity assessment and modern management of acute pancreatitis. Dr. Syal's role as Chairperson reflects her standing in the regional GI surgical community and her commitment to medical education.`,
    createdAt: new Date('2024-03-05'),
  },
]

export async function GET() {
  let created = 0
  let updated = 0

  for (const p of posts) {
    const existing = await prisma.post.findUnique({ where: { slug: p.slug } })
    if (existing) {
      await prisma.post.update({
        where: { slug: p.slug },
        data: {
          title: p.title,
          category: p.category,
          excerpt: p.excerpt,
          content: p.content,
          published: true,
        },
      })
      updated++
    } else {
      await prisma.post.create({
        data: {
          slug: p.slug,
          title: p.title,
          category: p.category,
          excerpt: p.excerpt,
          content: p.content,
          published: true,
          createdAt: p.createdAt,
        },
      })
      created++
    }
  }

  return NextResponse.json({
    message: 'Content seed complete',
    posts: { created, updated, total: posts.length },
    note: 'Add videos via the admin panel (/admin/videos) — real YouTube IDs were not available to seed automatically.',
  })
}
