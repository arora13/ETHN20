/**
 * All public copy lives in this file.
 * Replace the short lines, organization cards, citations, and “stay” notes
 * before you present. Add paragraphs by appending strings to `paragraphs`.
 * The layout updates on its own.
 */

export type Subsection = {
  id: string;
  title: string;
  kicker: string;
  paragraphs: string[];
};

export type EssaySource = {
  before: string;
  title: string;
  after: string;
  href?: string;
};

export type EssayPart = {
  title: string;
  paragraphs: string[];
  image?: SectionImage;
};

export type SectionImage = {
  src: string;
  alt: string;
  fit?: "cover" | "contain";
};

export type Section = {
  slug: string;
  index: string;
  nav: string;
  title: string;
  kicker: string;
  subsections?: Subsection[];
  essay?: string[];
  parts?: EssayPart[];
  images?: SectionImage[];
  sources?: EssaySource[];
};

export type CallLink = {
  name: string;
  href: string;
};

export type CallGroup = {
  title?: string;
  links: CallLink[];
};

export const site = {
  name: "ETHN 20",
  course: "Intro to Latino Studies",
  topic: "Economic justice for Latin communities",
  description:
    "A class site on economic justice for Latin communities. Three sections, and a page for giving, sources, and what to do next.",
};

export const sections: Section[] = [
  {
    slug: "legal-system",
    index: "01",
    nav: "Legal system / Housing",
    title: "Legal system / Housing",
    kicker:
      "The American legal system and housing market are other places where economic inequality ripples through the Latinė community.",
    parts: [
      {
        title: "Economic Inequality in the Legal System",
        paragraphs: [
          "The American legal system and housing market are other places where economic inequality ripples through the Latinė community. For starters, legal fees and fines may seem to carry the same consequences for a given violation, regardless of the individual's race. Yet in reality, their impact varies greatly depending on the charged party's financial situation and race, and it can further drive those consequences and the process. Research shows that \"Black and Latinx defendants are consistently involved with the court system for longer than White defendants, and hold more debt for comparable offenses\" (Bing et al., 2022, p. 128). This quote helps reinforce the point that economic equality looks very different from the perspective of the courtroom and judicial system and can vary beyond just the crime committed and financial background of someone. Still, race is another factor that drives their punishment time and process, which economically also creates further issues. While the monetary value of fees and processes affects someone financially secure differently than someone struggling, the fees and punishments they face go beyond the crime, and that economic disparity is prevalent here as well, further reinforcing the inequity mentioned before. To elaborate, existing institutions can reinforce inequality even when their rules appear neutral on paper.",
        ],
      },
      {
        title: "Housing Inequality and Generational Wealth",
        paragraphs: [
          "Beyond the legal system, economic inequality also affects Latinė communities through unequal access to housing and homeownership. Housing can provide more than a roof over your head; it can directly affect the wealth and opportunities of future generations by shaping their financial security and quality of life. In an article published by The Boston Globe, Johnston, Brinker, and Kardas-Nelson explain that homeownership is a major factor behind racial wealth disparities in Massachusetts. They report that \"Some 70 percent of white households here own their homes, according to census data, compared with 39 percent of Black households and 32 percent of Latino households\" (Johnston et al., 2026). This quote focuses on one state, but it also shows that many Hispanic households have lower homeownership rates, making it harder for Hispanic families to build generational wealth and financial stability. The article's framing of these disparities is also worth noting because it connects homeownership to historical discrimination and broader economic conditions rather than treating it as solely an individual financial decision. It highlights how Latino families face significant disparities in homeownership, limiting opportunities for long-term financial stability. That quote also underlines that Hispanic homeownership remains a significant barrier for the community in general, which is another signal of the structural issues at hand that caused this economic disparity. Whilst homeownership has increased over the past 10 years, housing and mortgage costs remain a major barrier. This can also be linked to the employment inequalities we discussed earlier, as lower wages mean families have less money to save, less money to put down on a mortgage, and less money to afford to live in areas with better economic opportunities. It's interesting to see how the wage gap and economic inequality spill over into other areas of life, creating a vicious cycle of problems and disparities. It also points to the structural issue that economic growth is, in fact, limited in terms of opportunity, as we continue to see saturated job markets and a continued lack of opportunity.",
        ],
        image: {
          src: "/legal/housing-legal.png",
          alt: "Two women standing in front of a house numbered 15474.",
        },
      },
    ],
    sources: [
      {
        before: "Bing et al. (2022). ",
        title: "",
        after: "",
        href: "https://doi.org/10.7758/RSF.2022.8.2.06",
      },
      {
        before: "Johnston et al. (2026). ",
        title: "",
        after: "",
        href: "https://login.libproxy.scu.edu/login?url=https://www.proquest.com/newspapers/racial-wealth-gap-persists-mass/docview/3373865956/se-2",
      },
    ],
  },
  {
    slug: "wages",
    index: "02",
    nav: "Wages",
    title: "Wages",
    kicker:
      "Both gender and immigration status complicate economic inequality because employment does not guarantee fair compensation.",
    essay: [
      "Both gender and immigration status complicate economic inequality because employment does not guarantee fair compensation. CalMatters reports that “undocumented women make 58 cents for every dollar paid to all men, 44 cents compared to white men” (Reyes-Velarde, 2023). This is an example that goes beyond undocumented women as a group, but helps show the overlapping barriers that undocumented Latina women may face due to gender, ethnicity, and immigration status. In the CalMatters article, Nancy L. Cohen, the president of the Gender Equity Policy Institute, also states that “undocumented women are also penalized for their immigration status and for their ethnicity” (Reyes-Velarde, 2023). Her explanation goes into how multiple barriers can overlap as both unequal treatment and social conditions.",
      "When looking at economic injustice in Latinx communities, it’s important to first examine the barriers that limit access to employment. In their study of discrimination in a low-wage market, Pager, Western, and Bonikowski sent applicants with equivalent resumes and skills to apply for roles in New York City (Pager et al., 2009). This places the emphasis of the study more on employer behavior, rather than how the applicant prepares, thus removing that variable. In the field experiment, white applicants received callbacks or job offers for 31% of applications, compared with 25.2% of Latino applicants (Pager et al., 2009). Even though this survey just covers entry-level roles in one city, it shows clear evidence that similar qualifications don't produce similar opportunities.",
      "Looking at financial security, the unequal access to employment and compensation raises concerns about this concept. In the article “Latino wealth gap persists despite $4 trillion economic role”, author Russell Contreras goes over the Latino-white wealth gap despite the economic contribution from Latinos. He states, “Latinos are the fastest-growing demographic in the U.S., but have $.22 in household wealth for every $1 held by white households” (Contreras,2026). This is important because wealth goes beyond employment, as this wealth gap could lead to limited financial protection in any situation.",
    ],
    images: [
      {
        src: "/wages/field-work.jpg",
        alt: "Farmworkers bent over rows of young plants in a field.",
      },
      {
        src: "/wages/latina-equal-pay.jpg",
        alt: "A woman holds a sign that reads Latina Equal Pay Day beside an image of a dollar bill.",
      },
      {
        src: "/wages/wage-gap.jpg",
        alt: "Chart comparing pay with white men: white women 77 cents, African American women 64 cents, and Hispanic women 56 cents.",
        fit: "contain",
      },
    ],
    sources: [
      {
        before: "Reyes-Velarde (2023). ",
        title: "",
        after: "",
        href: "https://calmatters.org/california-divide/2023/07/california-workers-2/",
      },
      {
        before: "Contreras (2026). ",
        title: "Latino wealth gap persists despite $4 trillion economic role",
        after: ". ",
        href: "https://www.axios.com/2026/04/14/latino-wealth-economic-growth-jobs",
      },
      {
        before: "Pager et al. (2009). ",
        title: "",
        after: "",
        href: "https://doi.org/10.1177/000312240907400505",
      },
    ],
  },
  {
    slug: "education-location",
    index: "03",
    nav: "Education / Location",
    title: "Education / Location",
    kicker:
      "Education and location shape access to opportunities and the chances of better education for the next generation.",
    essay: [
      "Education and location shape access to opportunities and the chances of better education for the next generation. For people trapped in poor economic conditions, their dilemmas are more likely to be passed on to their children rather than resolved.",
      "For low-income families, limited financial resources often restrict housing choices to neighborhoods with fewer economic opportunities or greater environmental risks. This inequality is also rooted in historical housing discrimination. In West Oakland, the redlining policy that was imposed in the early 20th century led to long-term underinvestment in this region and community segregation that eventually contributed to the underdevelopment of residential communities alongside industrial areas. Greer et al. (2024) found that a large percentage of the lowest-income Bay Area residents are bearing about 1.9 times the average level of fine particulate matter from port-related emissions, and for Black residents living in this area, the amount rises to about 2.2 times.",
      "The economic inequality also persists beyond differences in individual income. A study conducted by Sampson and Sharkey (2008), followed 3,863 families in Chicago for up to seven years, found that racial disparities in neighborhood economic conditions existed even after accounting for household income, education, and employment. Besides, family choices are still shaped by the neighborhoods they can access and the social divisions that already exist and would not disappear even if they moved to another neighbourhood.",
      "These disadvantages also contribute to the reproduction of poverty into the next generation. Children growing up in economically disadvantaged neighborhoods tend to have limited access to and opportunities for high-quality educational resources. At the same time, their parents also lack the financial conditions to relocate or the ability to support their children in pursuing high-level education and career development, such as finishing undergraduate education and offering career guidance. Adults facing unstable employment might also struggle to afford further education or vocational training, limiting their opportunities for economic advancement (Nelson et al., 2012). Therefore, minority families may be trapped in a dilemma where they can improve their working ability, nor supporting their offsprings to get higher education.",
      "As a result, economic disadvantage becomes a self-reinforcing loop: limited income restricts residential choices, residential inequality can limit educational and working opportunities, and unequal educational opportunities restrict future employment prospects and economic mobility. Economic injustice is therefore not merely an unequal distribution of wealth, but a process through which existing inequalities can be reproduced across generations.",
    ],
    images: [
      {
        src: "/education/classroom.png",
        alt: "A teacher helping students at their desks in a classroom.",
      },
      {
        src: "/education/day-labor-zone.png",
        alt: "A street sign that reads Day Labor Hiring Zone and Zona de Trabajo.",
      },
      {
        src: "/education/pm25-map.png",
        alt: "Bay Area map of PM2.5 concentration with the Port of Oakland marked POAK Location.",
        fit: "contain",
      },
    ],
    sources: [
      {
        before: "Greer, F., Bin Thaneya, A., & Horvath, A. (2024). ",
        title:
          "Environmental Justice and Systems Analysis for Air Quality Planning in the Port of Oakland in California",
        after:
          ". Environmental Science & Technology, 58(19), 8135–8148.",
        href: "https://doi.org/10.1021/acs.est.3c07728",
      },
      {
        before: "Sampson, R. J., & Sharkey, P. (2008). ",
        title:
          "Neighborhood Selection and the Social Reproduction of Concentrated Racial Inequality",
        after: ". Demography, 45(1), 1–29.",
      },
    ],
  },
];

export const sustain = {
  index: "04",
  nav: "Call to action",
  title: "Call to action",
  kicker: "",
  groups: [
    {
      links: [
        {
          name: "Latina Coalition of Silicon Valley",
          href: "https://www.latinacoalition.org/make-a-donation",
        },
        {
          name: "Latina Leadership and Career Development",
          href: "https://www.latinacoalition.org/ella",
        },
        {
          name: "SOMOS Mayfair",
          href: "https://www.somosmayfair.org/",
        },
      ],
    },
    {
      title: "SCU organizations and events",
      links: [
        {
          name: "SCU Multicultural Center",
          href: "https://www.mccscu.com/",
        },
        {
          name: "SCU Latiné Student Union",
          href: "https://www.mccscu.com/cultural-clubs/lsu",
        },
        {
          name: "SCU Hispanic Heritage Month Events",
          href: "https://www.scu.edu/belonging/heritage-month-celebrations/hispaniclatinex/",
        },
        {
          name: "SCU Hermanas Unidas",
          href: "https://www.mccscu.com/cultural-clubs/hermanas",
        },
      ],
    },
    {
      title: "Latino art, murals and cultural preservation",
      links: [
        {
          name: "Mexican Heritage Plaza Donations",
          href: "https://mhplaza.org/donate",
        },
        {
          name: "MACLA Latino Arts Donations",
          href: "https://maclaarte.org/support/",
        },
        {
          name: "Project Kooltura Community Mural Donations",
          href: "https://sanjoseparksfoundation.networkforgood.com/projects/91177-seven-trees-community-projects",
        },
        {
          name: "Local Color Community Murals",
          href: "https://www.localcolorsj.org/creative-services-program",
        },
        {
          name: "Downtown San José Mural Collection",
          href: "https://storymaps.arcgis.com/stories/d5139c270fe5463ba5fe69213268f3da",
        },
        {
          name: "MACSA Latino Youth Center",
          href: "https://www.somosmayfair.org/macsa",
        },
      ],
    },
  ] satisfies CallGroup[],
};

export function getSection(slug: string) {
  const section = sections.find((item) => item.slug === slug);
  if (!section) {
    throw new Error(`Unknown section: ${slug}`);
  }
  return section;
}

export function neighbors(slug: string) {
  const index = sections.findIndex((item) => item.slug === slug);
  const previous = sections[index - 1];
  const following = sections[index + 1];

  return {
    previous: previous
      ? { href: `/${previous.slug}`, label: previous.title }
      : { href: "/", label: "Home" },
    next: following
      ? { href: `/${following.slug}`, label: following.title }
      : { href: "/sustain", label: "Sustain" },
  };
}

export const routeOrder = [
  "/",
  ...sections.map((section) => `/${section.slug}`),
  "/sustain",
];

export function transitionType(from: string, to: string) {
  const origin = routeOrder.indexOf(from);
  const target = routeOrder.indexOf(to);
  if (origin < 0 || target < 0 || target === origin) return "nav-forward";
  return target > origin ? "nav-forward" : "nav-back";
}

export const navItems = [
  ...sections.map((section) => ({
    href: `/${section.slug}`,
    label: section.nav,
    index: section.index,
  })),
  { href: "/sustain", label: sustain.nav, index: sustain.index },
];
