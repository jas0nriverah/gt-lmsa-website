export interface OpenOpportunity {
  id: string;
  title: string;
  organization: string;
  category: string;
  audience: string;
  summary: string;
  eligibility: string[];
  applicationChecklist: string[];
  deadline: string;
  /** Full timestamp with an explicit timezone; omit for rolling opportunities. */
  deadlineAt?: string;
  sourceUrl: string;
  secondarySourceUrl?: string;
  featuredOnHome?: boolean;
  inAtlanta?: true;
  hasStipend?: true;
  /** Official source confirms the application cannot currently be submitted. */
  applicationUnavailableReason?: string;
  /** National cycle is open, but GT's required nomination window is unverified. */
  requiresCampusConfirmation?: true;
}

export const OPEN_OPPORTUNITIES_REVIEWED = "January 2, 2027";

/**
 * Reviewed opportunities. Only confirmed open applications appear on the home
 * page and at the top of /opportunities. Campus nomination windows awaiting
 * confirmation appear separately; dated listings expire automatically.
 */
export const openOpportunities: OpenOpportunity[] = [
  {
    id: "open-hand-backup-driver-2027-01-09",
    title: "Open Hand Saturday Back-Up Delivery Driver · January 9",
    organization: "Open Hand Atlanta",
    category: "Community service · meal delivery",
    audience: "Volunteers age 21+ with a vehicle, license, and liability insurance",
    summary:
      "The January 9, 2027 registration slot runs 10 a.m.–noon in Atlanta. The live form showed five spaces on January 2; availability can change. Deliver medically tailored meals using your own vehicle and gas; routes may take 1.5–3 hours.",
    eligibility: [
      "Age 21 or older, with a valid driver's license and vehicle liability insurance. Provide Open Hand an up-to-date automobile insurance card.",
      "Have room in a cleared trunk and backseat for 6–12 large meal boxes; bring a charged phone and pen.",
    ],
    applicationChecklist: [
      "Open the official registration form and select Saturday January 9, 2027. Only the driver should register; ask staff to record a passenger's service hours if needed. Complete the contact, date-of-birth, and address fields and follow the volunteer-profile prompts.",
      "Watch the Delivery Protocol Review and Delivery App Instructions videos linked in the form. Download WorkWave Route Manager; staff provide delivery login details on arrival.",
      "Follow the form's loading-bay pickup instructions at the Rockdale Road entrance. Registration is subject to remaining capacity; confirm the shift with Open Hand before traveling.",
    ],
    deadline: "Until filled · January 9, 2027 shift at 10 a.m. ET; no separate signup cutoff published",
    deadlineAt: "2027-01-09T10:00:00-05:00",
    sourceUrl: "https://donate.openhandatlanta.org/volunteer_shifts/856416/join",
    secondarySourceUrl: "https://www.openhandatlanta.org/faqs/",
    inAtlanta: true,
  },
  {
    id: "piedmont-newton-college-volunteers",
    title: "Piedmont Newton college volunteers",
    organization: "Piedmont Newton Hospital · Covington, Georgia",
    category: "Hospital volunteering and community service",
    audience: "College students able to travel to Covington",
    summary:
      "Support hospital patients, visitors, and staff. College applications are accepted year-round; placement is subject to available assignments.",
    eligibility: [
      "Current college student; mandatory orientation is offered only on Monday mornings.",
      "Complete a background check, the hospital’s two-step tuberculosis screenings, and a flu shot during flu season.",
    ],
    applicationChecklist: [
      "Complete and sign the linked adult volunteer application, including availability, reasons for volunteering, and work/volunteer history. College applicants use this form.",
      "Return the form to Volunteer Services as directed on the official page, either in person at the Knox Center information desk or by email. Complete required health screening, orientation, and service-area training before starting.",
    ],
    deadline: "Rolling · college students may apply year-round",
    sourceUrl: "https://www.piedmont.org/get-involved/volunteer/volunteer-at-piedmont-newton",
    secondarySourceUrl: "https://www.piedmont.org/-/media/files/get-involved/volunteer/newton/2023-02-pnt-adult-volunteer-application.pdf",
  },
  {
    id: "emory-healthprep-2027",
    inAtlanta: true,
    hasStipend: true,
    title: "Emory HealthPREP, Summer 2027",
    organization: "Emory University School of Medicine and Rollins School of Public Health",
    category: "Health professions preparation and clinical exposure",
    audience: "First-generation and/or low-income pre-health undergraduates and recent graduates",
    summary:
      "June 1–July 23: six virtual weeks and two residential weeks in Atlanta. MCAT/GRE preparation and possible shadowing. $1,000 stipend; residential housing provided. Travel and meals are extra.",
    eligibility: [
      "U.S. citizen or permanent resident; Pell-eligible and/or first-generation college student; science and cumulative GPA each at least 2.7.",
      "At least two undergraduate years completed. MCAT track requires two years of science/pre-health coursework including two organic-chemistry semesters; GRE track requires two years of coursework.",
      "Commit full time, including weekdays 8 a.m.–5 p.m. and some evenings; no summer classes. Gap-year/post-baccalaureate graduates may apply.",
    ],
    applicationChecklist: [
      "Use the linked unified HCOP/SDS application for HealthPREP. Prepare a personal statement of at most 500 words, CV/résumé, and financial-aid evidence if qualifying through low income.",
      "Arrange three recommendations (two college professors) and official electronic transcripts from all colleges attended. Send directly to the program per its instructions.",
    ],
    deadline: "January 21, 2027 at 5:00 p.m. EST",
    deadlineAt: "2027-01-21T17:00:00-05:00",
    sourceUrl: "https://med.emory.edu/education/outreach-recruitment/healthprep/index.html",
    secondarySourceUrl: "https://www.surveymonkey.com/r/VZDZRGM",
    featuredOnHome: true,
  },
  {
    id: "gt-human-neuroscience-reu-2027",
    inAtlanta: true,
    title: "Georgia Tech Human Neuroscience REU, 2027",
    organization: "Georgia Institute of Technology",
    category: "Paid summer research",
    audience: "Undergraduates interested in human neuroscience research",
    summary:
      "Ten weeks of mentored human neuroscience research, May 23–July 30, with EEG and fMRI training, workshops, and a final symposium. The program provides a $7,000 stipend and housing.",
    eligibility: [
      "All undergraduate students who are U.S. citizens or permanent residents may apply.",
      "Ideal candidates are entering junior or senior year, interested in graduate study, and/or have limited access to neuroscience research equipment. The program encourages underrepresented students and women; these are preferences, not additional eligibility restrictions.",
    ],
    applicationChecklist: [
      "Complete the official NSF ETAP application with biographical information and academic transcripts.",
      "Provide a two-page, double-spaced personal statement covering your interest and background in human neuroscience and how the program supports your goals.",
      "Arrange one recommendation; the application sends an upload link to your recommender.",
    ],
    deadline: "February 15, 2027 at 11:59 p.m. ET",
    deadlineAt: "2027-02-15T23:59:00-05:00",
    sourceUrl: "https://reu.neuroscience.gatech.edu/",
    secondarySourceUrl: "https://etap.nsf.gov/award/8643/opportunity/12325",
    featuredOnHome: true,
  },
  {
    id: "emory-orthopaedics-summer-scholars-2027",
    inAtlanta: true,
    hasStipend: true,
    title: "Emory Orthopaedics Summer Scholars, 2027",
    organization: "Emory University School of Medicine",
    category: "Clinical observation and mentorship",
    audience: "College juniors, seniors, gap-year students, and first- or second-year medical students",
    summary:
      "Six weeks of in-person orthopaedic observation, mentorship, and skills sessions in Atlanta, June 1–July 9. Housing is available and a stipend offsets travel and food; reliable transportation is required.",
    eligibility: [
      "Good academic standing at an accredited U.S. college or university; available for the entire session. The form explicitly permits U.S. non-citizen nationals and permanent residents; other immigration statuses should confirm eligibility.",
      "The form asks academic level as of August 1, 2026 despite the 2027 session; confirm how to answer if your class standing has changed.",
    ],
    applicationChecklist: [
      "Complete the live form, career-objective and interest responses, a 300–500-word essay, two responses of up to 300 words each, and a CV/résumé upload (PDF or Word).",
      "One recommendation is suggested, not required; follow the form's recommender instructions. Interview if invited.",
    ],
    deadline: "February 19, 2027 at 11:59 p.m. EST",
    deadlineAt: "2027-02-19T23:59:00-05:00",
    sourceUrl: "https://med.emory.edu/departments/orthopaedics/education/orthopaedic-summer-scholars-program/index.html",
    secondarySourceUrl: "https://form.jotform.com/Orthoform/emoryorthossp",
    featuredOnHome: true,
  },
  {
    id: "aspirnaut-undergraduate-2027",
    title: "Aspirnaut Undergraduate Research Internship, 2027",
    organization: "Aspirnaut · Vanderbilt University Medical Center",
    category: "Paid summer research",
    audience: "Rising college sophomores, juniors, and seniors interested in biomedical research",
    summary:
      "Renal biology and disease research in Nashville, May 31–July 31. The current benefits section lists $6,000 total for R25/Caver-funded participants; its FAQ still says $650 weekly. Confirm your award amount. Students pay housing, food, and travel and need funds until the first July 1 payment; needs-based travel aid may be available.",
    eligibility: [
      "GPA at least 3.0, good institutional standing, undergraduate study remaining, and valid health insurance throughout the internship.",
      "U.S. citizen, non-citizen national, or permanent resident; the program excludes F-1 students, asylum seekers, and refugees.",
    ],
    applicationChecklist: [
      "Complete the student REDCap application and arrange an official transcript sent directly by your school or transcript service, with latest grades.",
      "Arrange two recommendations, including one STEM instructor. All materials share the deadline. Berea College's separate December 18 deadline has passed.",
    ],
    deadline: "January 13, 2027 at 11:59 p.m. CST · general undergraduate route",
    deadlineAt: "2027-01-13T23:59:00-06:00",
    sourceUrl: "https://aspirnaut.org/undergraduate-internships/",
    secondarySourceUrl: "https://redcap.link/2027UndergraduateDiscoveryScienceApplication",
    featuredOnHome: true,
  },
  {
    id: "vanderbilt-vuse-summer-research-2027",
    title: "Vanderbilt Engineering Summer Research, 2027",
    organization: "Vanderbilt University School of Engineering",
    category: "Paid summer research",
    audience: "Current undergraduates at four-year colleges, including GT students",
    summary:
      "Full-time research in Nashville, May 24–July 30, with $8,000 support. Participants arrange housing. Projects include biomedical engineering and medical imaging.",
    eligibility: [
      "Current four-year-college undergraduates; students graduating before the program ends are ineligible. International students may apply, subject to visa requirements.",
      "No program-wide minimum GPA, engineering major, or prior research required. Review project-specific qualifications and citizenship restrictions.",
      "Participate in person; concurrent summer courses are not allowed. Calendar adjustments require lab approval.",
    ],
    applicationChecklist: [
      "Choose Summer Research Program, then VUSE Summer Research Program in the official portal. Submit student information, GPA, experience, a current transcript, a statement of purpose of one page or less, and up to three project choices.",
      "Provide one recommender's contact information. Letters accepted through January 31; submit the application by January 24 without waiting for the letter.",
    ],
    deadline: "January 24, 2027 · source lists 11:59 CST without a.m./p.m.; confirm cutoff · letters January 31",
    deadlineAt: "2027-01-24T11:59:00-06:00",
    sourceUrl: "https://engineering.vanderbilt.edu/research/undergraduate-summer-research/",
    secondarySourceUrl: "https://apply.vanderbilt.edu/apply/",
    featuredOnHome: true,
  },
  {
    id: "emory-inspire-2027",
    inAtlanta: true,
    title: "Emory INSPIRE infectious-disease research, Summer 2027",
    organization: "Emory University TREE",
    category: "Summer research",
    audience: "Current sophomores and juniors, including Georgia Tech students",
    summary:
      "Ten weeks of infectious-disease research and career preparation at Emory, May 24–July 30, 2027. Stipend and campus housing support are contingent on NIH funding; travel support may be available.",
    eligibility: [
      "Emory and non-Emory undergraduates who will be juniors or seniors during 2027–28.",
      "Participate in the in-person summer research experience. The public page does not specify a GPA or citizenship restriction; confirm any additional portal requirements before applying.",
    ],
    applicationChecklist: [
      "GT students: create an ECAS Service Portal account through the official program page and select INSPIRE.",
      "Prepare a CV, transcript, reference letter, personal statement, and career-goals statement.",
    ],
    deadline: "January 15, 2027 · closing time not published",
    deadlineAt: "2027-01-15T23:59:59-05:00",
    sourceUrl: "https://tree4health.emory.edu/programs/inspire.html",
    secondarySourceUrl: "https://collegeconnect.emory.edu/register/ecas_service_portal_login",
    featuredOnHome: true,
  },
  {
    id: "gt-student-ambassadors-2027",
    inAtlanta: true,
    title: "Georgia Tech Student Ambassadors, 2026–27 recruitment",
    organization: "Georgia Tech Alumni Association",
    category: "Leadership and service",
    audience: "Eligible on-campus Georgia Tech undergraduate and graduate students",
    summary:
      "Represent Tech through campus tours and Alumni Association events. Applications are open for the spring recruitment cycle.",
    eligibility: [
      "Two completed full-time GT semesters excluding summer; transfer and graduate applicants need one. Online graduate students are ineligible.",
      "Good academic and judicial standing; no graduation before December 2027, and December graduates must be on campus that fall.",
      "No spring 2027 out-of-town co-op or study abroad. Fulfill event/tour duties, Thursday 7–8 p.m. meetings, and mandatory February 20 retreat, 9 a.m.–5 p.m.",
    ],
    applicationChecklist: [
      "Create a Reviewr account and complete the application; review the attached bylaws and professional expectations. Public instructions do not enumerate all application questions.",
      "If invited, book an interview by January 22 at noon EST; attend business interviews January 25–27 and social interviews February 1–2.",
    ],
    deadline: "January 17, 2027 at 11:59 p.m. EST",
    deadlineAt: "2027-01-17T23:59:00-05:00",
    sourceUrl: "https://www.gtalumni.org/student-programs/student-ambassadors/apply-to-be-a-student-ambassador.html",
    secondarySourceUrl: "https://my.reviewr.com/s2/site/GT_Student_Ambassadors_Recruitment_2026-2027_Application?redir=micrositedesign",
    featuredOnHome: true,
  },
  {
    id: "goldwater-summer-research-internship-2027",
    title: "Goldwater Summer Research Internship, 2027",
    organization: "Barry Goldwater Scholarship and Excellence in Education Foundation",
    category: "Paid summer research",
    audience: "Undergraduate freshmen and sophomores at U.S. colleges",
    summary:
      "New summer research placements in chemistry, computing, engineering, life sciences, and physics. The program lists $10,500 to cover the internship and related expenses.",
    eligibility: [
      "Currently an undergraduate freshman or sophomore at an accredited two-year or four-year U.S. institution.",
      "U.S. citizen or permanent resident.",
      "Project-specific schedules, prior-experience expectations, housing, and costs vary; read each project description.",
    ],
    applicationChecklist: [
      "Submit the online application and choose up to two projects.",
      "Review the selected projects for any additional materials and logistics.",
    ],
    deadline: "November 2, 2026 at 5:00 p.m. CT · deadline passed",
    deadlineAt: "2026-11-02T17:00:00-06:00",
    sourceUrl: "https://www.goldwaterinternship.gov/",
    featuredOnHome: true,
  },
  {
    id: "georgia-tech-first-year-merit-scholarships-2027",
    title: "Georgia Tech first-year merit scholarships",
    organization: "Georgia Tech Undergraduate Admission",
    category: "Scholarship consideration",
    audience: "High school seniors applying as first-year students from outside Georgia",
    summary:
      "Apply through Early Action 2 to be considered for merit awards, including the Stamps President’s Scholars Program and Georgia Tech Gold Scholarship. There is no separate scholarship application.",
    eligibility: [
      "Must be applying to Georgia Tech as a first-year student; Early Action 2 is for non-Georgia applicants.",
      "Complete a Common Application, transcript, SAT/ACT score submission, and any other materials requested in the admission portal.",
      "The admissions page lists November 2, 2026 as the Early Action 2 application deadline; all deadlines are 11:59 p.m. in the applicant’s time zone.",
    ],
    applicationChecklist: [
      "Submit the Common Application by November 2, 2026, at 11:59 p.m. in your time zone.",
      "Additional documents are due November 16; self-reported test scores are due December 8. Follow Undergraduate Admission's deadlines; the Gold Scholars page currently lists a conflicting November 3 date.",
    ],
    deadline: "November 2, 2026 · Early Action 2 application",
    deadlineAt: "2026-11-02T23:59:59-05:00",
    sourceUrl: "https://admission.gatech.edu/first-year/deadlines",
    secondarySourceUrl: "https://goldscholars.em.gatech.edu/apply/selection-process",
    featuredOnHome: true,
  },
  {
    id: "doe-suli-summer-2027",
    title: "DOE Science Undergraduate Laboratory Internships (SULI)",
    organization: "U.S. Department of Energy Office of Science",
    category: "Paid summer research",
    audience: "Full-time undergraduates and eligible recent graduates",
    summary:
      "Paid 10-week research internships at participating Department of Energy laboratories and facilities.",
    eligibility: [
      "Full-time enrollment at an accredited undergraduate institution, or meet the DOE definition for an eligible recent graduate.",
      "By the application deadline: at least one matriculated semester, 12 total undergraduate credits including 6 STEM credits, and a cumulative college GPA of at least 3.0.",
      "At least 18 years old when the internship begins; U.S. citizen or lawful permanent resident.",
    ],
    applicationChecklist: [
      "Complete the online application, including laboratory choices, research interests, and essays.",
      "Upload current and applicable prior undergraduate transcripts with personal information redacted.",
      "Request two letters of support through the online system.",
    ],
    deadline: "January 6, 2027 at 5:00 p.m. ET",
    deadlineAt: "2027-01-06T17:00:00-05:00",
    sourceUrl: "https://science.osti.gov/wdts/suli/how-to-apply",
    secondarySourceUrl: "https://science.osti.gov/wdts/suli/Eligibility",
    featuredOnHome: true,
  },
  {
    id: "georgia-tech-aid-2027-28",
    title: "Georgia Tech 2027–28 financial aid and scholarship application",
    organization: "Georgia Tech Office of Scholarships and Financial Aid",
    category: "Scholarships and financial aid",
    audience: "Returning Georgia Tech undergraduate students applying for 2027–28 aid",
    summary:
      "The 2027–28 Georgia Tech aid application and FAFSA are open. Returning students must reapply each year to be considered for aid and renewal of previous scholarships.",
    eligibility: [
      "Complete the 2027–28 Georgia Tech Application for Scholarships and Financial Aid (GT App) in OSCAR using a GT account.",
      "Complete the 2027–28 FAFSA for federal aid or need-based institutional funds; the FAFSA uses 2025 tax information.",
      "Georgia residents seeking only HOPE or Zell Miller may submit GSFAPPS instead of FAFSA, but still need the GT App.",
    ],
    applicationChecklist: [
      "OSFA announces a February 15, 2027 extension for 2027–28 financial aid. The returning-student instructions still list January 31; confirm applicability with OSFA and submit early when possible.",
      "Check the OSFA instructions for your student type and any requested documents.",
    ],
    deadline: "February 15, 2027 · OSFA extension; returning-student page still lists January 31",
    deadlineAt: "2027-02-15T23:59:59-05:00",
    sourceUrl: "https://finaid.gatech.edu/apply/returning-undergraduate/",
    secondarySourceUrl: "https://finaid.gatech.edu/",
    featuredOnHome: true,
  },
  {
    id: "georgia-tech-sure-2027",
    inAtlanta: true,
    title: "Georgia Tech SURE 2027",
    organization: "Georgia Tech College of Engineering",
    category: "Summer research",
    audience: "Rising juniors and seniors in computing, engineering, science, or technology",
    summary:
      "A summer research experience at Georgia Tech. Program dates are May 23–July 30, 2027; prior research experience is helpful but not required.",
    eligibility: [
      "Rising junior or senior at a U.S. college or university; must not have graduated by May 2027.",
      "Computing, engineering, science, or other technology major; cumulative GPA of at least 2.75.",
      "U.S. citizen or permanent resident; interested in attending graduate school.",
    ],
    applicationChecklist: [
      "Submit a statement of interest and unofficial transcript through Georgia Tech’s InfoReady portal.",
      "Request one recommendation letter from a faculty member; all materials are due by February 15, 2027.",
    ],
    deadline: "February 15, 2027",
    deadlineAt: "2027-02-15T23:59:59-05:00",
    sourceUrl: "https://sure.gatech.edu/apply",
    secondarySourceUrl: "https://sure.gatech.edu/frequently-asked-questions",
    featuredOnHome: true,
  },
  {
    id: "goldwater-scholarship-2027",
    requiresCampusConfirmation: true,
    title: "Barry Goldwater Scholarship, 2027 competition",
    organization: "Barry Goldwater Scholarship and Excellence in Education Foundation",
    category: "Research scholarship",
    audience: "Sophomores and juniors pursuing research careers in science, math, or engineering",
    summary:
      "The national 2027 nomination cycle is open, but Georgia Tech’s internal nomination deadline and current availability could not be confirmed. Contact the campus fellowship adviser before preparing an application; the national deadline does not establish that GT nominations remain open.",
    eligibility: [
      "Sophomore or junior at an accredited U.S. two-year or four-year institution and full-time during funded terms.",
      "Cumulative college GPA of at least 3.0 and a research career goal in natural science, mathematics, or engineering; medicine qualifies when research is central to the career plan.",
      "U.S. citizen, U.S. national, or U.S. permanent resident.",
    ],
    applicationChecklist: [
      "Start with the Goldwater Student Interest Form and contact Georgia Tech Prestigious Fellowships Advising about the campus deadline.",
      "If selected for nomination, prepare the questionnaire, research essay, three recommendation letters, and transcripts.",
    ],
    deadline: "Campus deadline varies; national nomination deadline January 29, 2027 at 5:00 p.m. CT",
    deadlineAt: "2027-01-29T18:00:00-05:00",
    sourceUrl: "https://goldwaterscholarship.gov/students/nomination/",
    secondarySourceUrl: "https://www.success.gatech.edu/prestigious-fellowships/",
  },
  {
    id: "truman-scholarship-2027",
    requiresCampusConfirmation: true,
    title: "Harry S. Truman Scholarship, 2027 competition",
    organization: "Harry S. Truman Scholarship Foundation",
    category: "Leadership and public-service scholarship",
    audience: "Undergraduates nearing graduation and planning a career in public service",
    summary:
      "The national 2027 competition is underway and offers up to $30,000 for graduate or professional study. Institutional nomination is required; Georgia Tech’s internal deadline and current nomination availability could not be confirmed.",
    eligibility: [
      "In the penultimate year of an undergraduate degree lasting four years or more, or the final year of a degree lasting three years or fewer; enrolled at an accredited U.S. institution.",
      "U.S. citizen, U.S. national resident of American Samoa, or expecting citizenship by the award date; institutional nomination is required.",
      "Strong public/community service and leadership record, with plans for a career in government or another public-service field.",
    ],
    applicationChecklist: [
      "Contact Georgia Tech Prestigious Fellowships Advising now for the campus nomination process and internal deadline.",
      "Nominees complete the application and supporting materials through the Foundation’s system.",
    ],
    deadline: "February 2, 2027 at 11:59 p.m. in your time zone · national deadline; GT deadline unverified",
    deadlineAt: "2027-02-02T23:59:59-05:00",
    sourceUrl: "https://www.truman.gov/apply/applying/2026-announcements",
    secondarySourceUrl: "https://www.truman.gov/apply/applying/bulletin-information",
  },
  {
    id: "gt-lead-fellows-2026-27",
    inAtlanta: true,
    title: "Georgia Tech LEAD Fellows (coaches)",
    organization: "Georgia Tech Leadership Education and Development",
    category: "Leadership",
    audience: "Upper-level Georgia Tech undergraduate and graduate students",
    summary:
      "Coach Georgia Tech students developing their leadership skills. AY 2026–27 student applications are open on a rolling basis.",
    eligibility: [
      "Upper-level Georgia Tech undergraduate or graduate student.",
      "Demonstrated leadership experience and a commitment to coaching and developing others.",
      "Plan for weekly coaching, training, and program activities; the page lists about 1–2 hours per week and up to 2–3 hours during some activities.",
    ],
    applicationChecklist: [
      "Use the student application linked from the official LEAD Fellows page.",
      "Applications are reviewed on a rolling basis; the program describes a fall training and fall-to-spring commitment.",
    ],
    deadline: "Rolling application · AY 2026–27",
    sourceUrl: "https://leadership.gatech.edu/programs/lead-fellows-coaches",
  },
  {
    id: "sharp-index-scholarships-2026-27",
    title: "Sharp Index Scholarships, 2026–27",
    organization: "Sharp Index",
    category: "Health scholarship",
    audience: "Undergraduate, graduate, professional, and medical students in health-related fields",
    summary:
      "Two scholarship tracks support work related to clinician well-being, healthcare workforce mental health, or health equity. The Health Equity Scholarship offers a $5,000 flexible-use educational grant and optional professional support.",
    eligibility: [
      "Pursuing a pathway related to medicine, healthcare, public health, mental health, medical education, healthcare research, or healthcare leadership.",
      "Show a meaningful connection to the scholarship’s mission through education, service, advocacy, lived experience, research, or career goals.",
      "The Health Equity track is for eligible applicants from historically underrepresented or underserved populations and identities; review both tracks’ requirements before applying.",
      "Current Sharp Index directors, officers, employees, and their immediate family or household members are ineligible.",
    ],
    applicationChecklist: [
      "Prepare educational and career goals, a résumé or CV, a short mission-alignment statement, and relevant research, advocacy, service, or community experience.",
      "Health Equity applicants also propose a topic and format for a knowledge-sharing contribution. Recommendation letters are not required for the initial application unless a track says otherwise.",
    ],
    deadline: "Closed · November 30, 2026 at 11:59 p.m. ET",
    deadlineAt: "2026-11-30T23:59:59-05:00",
    sourceUrl: "https://sharpindex.org/scholarship-extended-requirement",
    featuredOnHome: true,
  },
  {
    id: "noaa-hollings-scholarship-2027",
    applicationUnavailableReason: "NOAA reports a temporary application outage. The cycle remains open through January 31; use the sample application on the official page to prepare offline and check for restored access.",
    title: "NOAA Ernest F. Hollings Scholarship, 2027",
    organization: "National Oceanic and Atmospheric Administration",
    category: "Scholarship and paid internship",
    audience: "Second-year undergraduates in NOAA mission-related fields",
    summary:
      "Up to $40,000 in support, including $9,500 per year for junior and senior year, a paid 10-week NOAA internship, and conference travel funding. Relevant areas include biological and social sciences as well as other NOAA mission disciplines.",
    eligibility: [
      "U.S. citizen enrolled full time as an undergraduate sophomore (or third year in a five-year program); anticipated bachelor's graduation date must be December 2028 through August 2029.",
      "At least a 3.0 GPA and a major in a NOAA mission-relevant field. Community college students transferring to a four-year college in Fall 2027 may also be eligible.",
    ],
    applicationChecklist: [
      "Submit the online application, essay responses, transcripts from every college attended, and an official document listing your anticipated graduation date.",
      "Request two references through the application system; at least one must be an academic reference. Make sure both submit their forms before the deadline.",
    ],
    deadline: "January 31, 2027 at 11:59 p.m. ET",
    deadlineAt: "2027-01-31T23:59:59-05:00",
    sourceUrl: "https://www.noaa.gov/office-education/undergraduate-scholarships",
    secondarySourceUrl: "https://www.noaa.gov/office-education/hollings-scholarship/prospective/faq",
    featuredOnHome: true,
  },
  {
    id: "nih-sip-summer-2027",
    title: "NIH Summer Internship Program (SIP), Summer 2027",
    organization: "National Institutes of Health",
    category: "Paid biomedical and health research",
    audience: "College, graduate, and professional students interested in full-time summer research",
    summary:
      "Full-time research placements across NIH biomedical, behavioral, and social-science labs. Stipends are set by education level. NIH does not provide housing, and interns must show proof of health insurance.",
    eligibility: [
      "U.S. citizen or permanent resident, at least 18 by September 30, 2027, and enrolled at least half time in college, graduate, or professional school when applying. Accepted fall graduate students may also qualify; permanent residents must attend or be accepted at a U.S. institution.",
      "Graduating high-school seniors must meet NIH’s separate age and enrollment rules. Those who are 17 on June 1 and turn 18 by September 30 must live within 40 miles of an NIH campus.",
      "Able to commit to a full-time summer research appointment; specific NIH institutes and labs may have additional requirements.",
    ],
    applicationChecklist: [
      "Apply through the NIH Application Center; provide coursework and grades, a CV or résumé, and a personal statement about research interests and goals.",
      "Enter two references, then contact NIH principal investigators whose research interests you. Reference letters are due February 2, after the application closes.",
    ],
    deadline: "January 26, 2027 at 12:00 p.m. ET · references due February 2 at noon ET",
    deadlineAt: "2027-01-26T12:00:00-05:00",
    sourceUrl: "https://www.training.nih.gov/research-training/pb/sip/",
    featuredOnHome: true,
  },
  {
    id: "mount-sinai-surp4us-2027",
    hasStipend: true,
    title: "Mount Sinai SURP4US, Summer 2027",
    organization: "Icahn School of Medicine at Mount Sinai",
    category: "Biomedical research · PhD and MD-PhD pathway",
    audience: "Rising juniors and seniors with limited research access who plan to pursue a biomedical PhD or MD-PhD",
    summary:
      "A 10-week mentored biomedical-research program for students who are socioeconomically disadvantaged and/or have had limited access to research. Participants receive a $5,000 stipend and housing allowance. This program is for future PhD or MD-PhD applicants, not MD-only applicants.",
    eligibility: [
      "Currently a sophomore or junior at a four-year U.S. undergraduate institution, including U.S. territories.",
      "Explain barriers to hands-on research access or relevant socioeconomic disadvantage; have a strong science background and a goal of pursuing biomedical research professionally.",
    ],
    applicationChecklist: [
      "Complete the online application and provide copies of high-school and college transcripts.",
      "Request three recommendation letters; at least two should address your research interests or experience. Both the Summer 2027 program page and admissions instructions list January 15; no closing time is published.",
    ],
    deadline: "January 15, 2027 · closing time not published",
    deadlineAt: "2027-01-15T23:59:59-05:00",
    sourceUrl: "https://icahn.mssm.edu/education/non-degree/surp4us",
    secondarySourceUrl: "https://icahn.mssm.edu/education/admissions/graduate-education/summer-undergraduate",
  },
  {
    id: "bcm-smart-2027",
    title: "Baylor SMART Program, Summer 2027",
    organization: "Baylor College of Medicine",
    category: "Paid biomedical research",
    audience: "Undergraduates interested in research careers, especially PhD-oriented students",
    summary:
      "Nine weeks of mentored biomedical research and career development in Houston. The program offers about $6,000 in compensation, which may be split between salary and housing or travel support depending on funding.",
    eligibility: [
      "At least a 3.0 GPA, currently enrolled at a U.S. college or university, and returning to complete your undergraduate degree after the summer; no graduation before or during the program.",
      "Previous research is valuable but not required, except for first-year students, who need prior research experience or a national or international science-fair award. International students need U.S. work authorization.",
      "The program encourages students pursuing PhD research careers; it is not a clinical or medical-school preparation program.",
    ],
    applicationChecklist: [
      "Submit the online application, an unofficial transcript, and two recommendation letters from math, science, or engineering faculty; at least one recommender must be from your university.",
      "Commit to the full nine-week program and be ready to provide health-insurance and immunization records if selected.",
    ],
    deadline: "January 22, 2027 at 8:00 a.m. CT",
    deadlineAt: "2027-01-22T09:00:00-05:00",
    sourceUrl: "https://www.bcm.edu/education/graduate-school-of-biomedical-sciences/degree-programs-and-certificates/smart-program",
    secondarySourceUrl: "https://www.bcm.edu/education/graduate-school-of-biomedical-sciences/degree-programs-and-certificates/smart-program/admissions",
  },
  {
    id: "uic-surf-2027",
    title: "UIC Summer Undergraduate Research Fellowship (SURF), 2027",
    organization: "University of Illinois Chicago Retzky College of Pharmacy",
    category: "Paid biomedical research",
    audience: "Sophomores and juniors in biology, chemistry, biochemistry, or related fields pursuing research training",
    summary:
      "A 10-week biomedical-research fellowship with an independent mentored project, seminars, and career development. Participants receive $7,000 and travel support to and from Chicago.",
    eligibility: [
      "U.S. citizen or permanent resident, GPA of at least 3.2, and available for the full 10 weeks.",
      "Strong interest in an advanced research degree such as a PhD or PharmD/PhD; the program is not aimed at MD-only applicants. Students from groups underrepresented in health-related sciences are encouraged to apply.",
    ],
    applicationChecklist: [
      "Submit the application form, personal statement, and transcripts by January 25, 2027. Applications sent December 23–January 3 receive receipt confirmation January 4.",
      "Request two letters from current or former professors, instructors, or advisers. Letters must be signed, on institutional letterhead, and emailed directly to the program by the deadline.",
    ],
    deadline: "January 25, 2027",
    deadlineAt: "2027-01-26T00:00:00-06:00",
    sourceUrl: "https://surf.pharmacy.uic.edu/apply/",
    secondarySourceUrl: "https://surf.pharmacy.uic.edu/",
    featuredOnHome: true,
  },
  {
    id: "wake-forest-bme-informatics-summer-research-2027",
    title: "Wake Forest Biomedical Engineering and Informatics Summer Research Program, 2027",
    organization: "Wake Forest University School of Medicine",
    category: "Paid summer research",
    audience: "Undergraduate and master's students in biomedical engineering, computing, science, or related fields",
    summary:
      "A 10-week research program in areas such as cancer diagnostics, injury prevention, medical devices, biomedical informatics, and medical imaging. The program provides a stipend and funded shared campus housing for non-local participants.",
    eligibility: [
      "At least 18 by the start date, completed two semesters of undergraduate or master's education, GPA of at least 3.0, and actively enrolled at a U.S. institution; students graduating before May 25, 2027 are not eligible.",
      "U.S. citizens, nationals, permanent residents, and students attending a U.S. institution on an F-1 or J-1 visa may apply; international places are limited.",
    ],
    applicationChecklist: [
      "Submit the online application with a one-page personal statement, résumé or CV, transcripts, and one academic or professional reference.",
      "Commit to the May 25–July 30, 2027 program; a recommendation letter is optional but encouraged.",
    ],
    deadline: "January 29, 2027",
    deadlineAt: "2027-01-30T00:00:00-05:00",
    sourceUrl: "https://school.wakehealth.edu/departments/biomedical-engineering/center-for-injury-biomechanics/summer-research-opportunities",
    featuredOnHome: true,
  },
  {
    id: "uva-srip-2027",
    title: "UVA Summer Research Internship Program (SRIP), 2027",
    organization: "University of Virginia School of Medicine",
    category: "Paid biomedical research",
    audience: "Undergraduates considering biomedical research; rising juniors and seniors are typical applicants",
    summary:
      "A 10-week mentored research experience with a $6,000 stipend, housing, and travel support. First-year students, non-science majors transitioning to science, and pre-med students moving toward research may also apply.",
    eligibility: [
      "Undergraduate student who is a U.S. citizen or permanent resident; some limited positions may consider international students under different funding.",
      "No minimum GPA or prior research experience is required. Participants must commit full time for the 10 weeks and have health insurance.",
    ],
    applicationChecklist: [
      "Submit the online application, an unofficial transcript, and personal statements about career goals and research interests.",
      "Request two faculty or adviser recommendation letters. Applications are due February 1; recommendation letters are due within seven days after that deadline.",
    ],
    deadline: "February 1, 2027 at 11:59 p.m. ET",
    deadlineAt: "2027-02-02T00:00:00-05:00",
    sourceUrl: "https://med.virginia.edu/education/biomedical-sciences/summer-research-internship-program",
    secondarySourceUrl: "https://med.virginia.edu/education/biomedical-sciences/summer-research-internship-program/how-to-apply",
  },
  {
    id: "penn-suip-2027",
    title: "Penn Summer Undergraduate Internship Program (SUIP), 2027",
    organization: "University of Pennsylvania Perelman School of Medicine",
    category: "Paid biomedical research",
    audience: "Undergraduates aspiring to PhD or MD-PhD study in biomedical sciences",
    summary:
      "A 10-week biomedical research internship with a $5,500 stipend, campus housing, a meal plan, and one round-trip to Penn. The program is intended for doctoral research pathways rather than MD-only applicants.",
    eligibility: [
      "U.S. citizen or permanent resident enrolled in a four-year college for the fall after the program; graduating seniors and students unable to attend all 10 weeks are not eligible.",
      "No prior research experience is required; preference is given to students who have completed sophomore or junior year, especially those with limited access to research opportunities.",
    ],
    applicationChecklist: [
      "Submit a résumé or CV, unofficial transcript, two recommendation letters, a research and personal statement, and a 150–200 word community statement.",
      "Use Penn's application for Summer 2027; all materials, including letters, must arrive by the deadline. The Leadership Alliance portal's opening and closing dates remain unannounced on Penn's page.",
    ],
    deadline: "February 1, 2027 at 11:59 p.m. ET",
    deadlineAt: "2027-02-02T00:00:00-05:00",
    sourceUrl: "https://www.med.upenn.edu/research-trainee-affairs/suip/",
  },
  {
    id: "black-health-equity-scholarship-2026",
    title: "Black Health Equity Scholarship, 2026",
    organization: "Black Health",
    category: "Health equity scholarship",
    audience: "Students age 17+ in a U.S. health-related college or training program",
    summary:
      "This cycle closed early on November 12, 2026, replacing the originally published December 1 deadline. Check the official source for a future cycle.",
    eligibility: [
      "At least 17 years old and a legal U.S. resident; enrolled in or admitted to an accredited U.S. college, university, or training program in a health-related field.",
      "The program must start or continue in 2027, and applicants must show a genuine commitment to improving Black health outcomes.",
      "Provide a school-issued email address or a registrar/program contact to verify enrollment if selected.",
    ],
    applicationChecklist: [
      "Write a 500–800 word essay about one specific health gap affecting Black communities and cite a primary source such as a study, federal dataset, or published report.",
      "Write a 100–300 word response describing your next concrete career or education step and when you plan to take it.",
      "Submit your own writing; AI-written essays are prohibited. Immediate family of Black Health staff are ineligible.",
    ],
    deadline: "Closed early November 12, 2026 · originally December 1",
    deadlineAt: "2026-11-12T00:00:00-05:00",
    sourceUrl: "https://www.blackhealth.org/careers/scholarships/black-health-equity-scholarship/",
    secondarySourceUrl: "https://www.blackhealth.org/careers/scholarships/black-health-equity-scholarship/apply/",
    featuredOnHome: true,
  },
  {
    id: "project-ahead-2027",
    title: "Project AHEAD Community Health Internship, Summer 2027",
    organization: "Charles B. Wang Community Health Center",
    category: "Paid community health internship",
    audience: "Second-, third-, and fourth-year undergraduates at four-year colleges",
    summary:
      "A paid, 10-week, fully in-person internship in Flushing and Lower Manhattan, New York City. Interns explore primary care, social work, health education, community programming, and research.",
    eligibility: [
      "Currently attending a four-year college or university as a second-, third-, or fourth-year student; high-school, AP, and IB credits do not count toward class standing.",
      "Interested in healthcare, health equity, community health, primary care, and serving historically excluded communities, including Asian American communities.",
      "Available June 1–August 6, 2027, weekdays 9 a.m.–5 p.m., with some early mornings, evenings, and weekends; the role requires travel around New York City.",
      "The application page excludes international students and students studying temporarily in the United States who plan to return home after their studies. Housing, food, and travel expenses are not covered.",
    ],
    applicationChecklist: [
      "Submit the preliminary form, résumé, and academic transcripts by December 13, 2026 at 11:59 p.m. ET. Prepare everything first: the form has no save-and-return option.",
      "After submitting the preliminary form, follow the program's instructions for short-answer responses and one recommendation letter; both are due January 17, 2027 at 11:59 p.m. ET.",
    ],
    deadline: "Closed · December 13, 2026 at 11:59 p.m. ET · preliminary application",
    deadlineAt: "2026-12-13T23:59:59-05:00",
    sourceUrl: "https://www.cbwchc.org/chi/project-ahead-internships",
    secondarySourceUrl: "https://cbwchc.applicantstack.com/x/detail/a23gs1h9nllu?preview=1",
    featuredOnHome: true,
  },
  {
    id: "uchicago-advanced-research-internship-2027",
    applicationUnavailableReason: "UChicago reports emergency maintenance on its application platform and asks applicants to check back for reopening. The published January 18 deadline remains listed.",
    title: "UChicago Advanced Research Internship, Summer 2027",
    organization: "University of Chicago Medicine Comprehensive Cancer Center",
    category: "Paid cancer research internship",
    audience: "College sophomores and juniors interested in research or medicine",
    summary:
      "A 10-week, full-time cancer research internship with a $5,000 taxable stipend, plus monthly career development, leadership, community outreach, and mentoring activities through May 2028. Housing and travel are not provided.",
    eligibility: [
      "College sophomore or junior when applying and at least 16 at the start of the Summer 2027 program.",
      "Strong interest in scientific research or medicine, a strong academic record especially in math and science, and availability for the full-time summer program and monthly activities through May 2028.",
      "Immediate family members of the program leadership team or UChicago faculty are not eligible.",
    ],
    applicationChecklist: [
      "Submit the online application with academic information, including GPA and a recent transcript, contact information, and short responses of up to 250 words each.",
      "Arrange for two recommendations, including at least one from a teacher or professor, by the application deadline.",
    ],
    deadline: "January 18, 2027 at 11:59 p.m. CT",
    deadlineAt: "2027-01-18T23:59:59-06:00",
    sourceUrl: "https://www.uchicagomedicine.org/cancer/education-outreach/student-education/high-school-undergraduate/dicr",
    secondarySourceUrl: "https://redcap.link/2027UCCCCPathwayPrograms",
    featuredOnHome: true,
  },
  {
    id: "grady-volunteer-program-2026",
    inAtlanta: true,
    title: "Grady Health volunteer opportunities",
    organization: "Grady Health System",
    category: "Atlanta hospital community service · nonclinical",
    audience: "Students and community members interested in serving at Grady in Atlanta",
    summary:
      "Grady describes nonclinical volunteer areas such as Guest Services and campus beautification. Check the portal for current openings; Women’s Services Liaison placements are waitlist only.",
    eligibility: [
      "The volunteer program welcomes students and community members; applicants complete an interview, health screening, and background check.",
      "Volunteers must commit to at least one year of service and a minimum of three hours each week.",
    ],
    applicationChecklist: [
      "Review the current open roles and submit the application through Grady's volunteer portal.",
      "Complete the interview, health screening, background check, orientation, and training before placement.",
    ],
    deadline: "Rolling · apply for currently listed roles",
    sourceUrl: "https://www.gradyhealth.org/volunteer/",
    secondarySourceUrl: "https://www.volgistics.com/appform/1652843896",
    featuredOnHome: true,
  },
  {
    id: "udall-undergraduate-scholarship-2027",
    requiresCampusConfirmation: true,
    title: "Udall Undergraduate Scholarship, 2027",
    organization: "Morris K. Udall and Stewart L. Udall Foundation",
    category: "Public-service and environmental scholarship",
    audience: "Sophomores and juniors pursuing environmental careers, or enrolled Native/Alaska Native students pursuing health care or Tribal public policy",
    summary:
      "The national 2027 application is available, but only a faculty representative can grant access. Georgia Tech’s internal nomination deadline and current availability could not be confirmed; check with campus advising before preparing materials.",
    eligibility: [
      "For the environment category: U.S. citizen, national, or permanent resident; sophomore or junior at an accredited institution; and planning a career related to the environment.",
      "For Native health care or Tribal public policy: U.S. citizen, national, or permanent resident; an enrolled member of a federally recognized tribe; and pursuing health care or Tribal public policy.",
    ],
    applicationChecklist: [
      "Contact Georgia Tech Prestigious Fellowships Advising now about the campus nomination process, faculty representative, and internal deadline; students cannot access the application without a faculty representative.",
      "Prepare the 11-question application, an 800-word essay, college transcripts, and three recommendation letters. Additional documents apply to Native health care/Tribal public policy applicants and some permanent residents.",
      "Faculty representatives must register applicants by March 3, 2027, before the national submission deadline on March 4.",
    ],
    deadline: "March 4, 2027 at 11:59 p.m. MST · campus deadline may be earlier",
    deadlineAt: "2027-03-05T01:59:59-05:00",
    sourceUrl: "https://www.udall.gov/ourprograms/scholarship/apply",
    secondarySourceUrl: "https://www.udall.gov/OurPrograms/Scholarship/ImportantDates",
  },
  {
    id: "nyu-grossman-surp-2027",
    title: "NYU Grossman Summer Undergraduate Research Program (SURP), 2027",
    organization: "NYU Grossman School of Medicine · Vilcek Institute",
    category: "Paid biomedical research",
    audience: "Undergraduates with bench-laboratory experience pursuing biomedical research",
    summary:
      "Full-time research in New York City, June 1–July 30, 2027, with $5,000, housing, and round-trip travel reimbursement. Students cover food and other living costs.",
    eligibility: [
      "U.S. citizen or permanent resident; completed sophomore or junior year of college.",
      "At least one full semester of bench-laboratory research and commitment to the entire program.",
    ],
    applicationChecklist: [
      "Submit materials through NYU's application portal. Selection considers research experience, academic record, and recommendations from faculty advisers or research supervisors.",
      "Check the portal's full materials instructions; the public pages do not specify the number of recommendation letters.",
    ],
    deadline: "February 2, 2027 at 5:00 p.m. ET",
    deadlineAt: "2027-02-02T17:00:00-05:00",
    sourceUrl: "https://med.nyu.edu/research/vilcek-institute-graduate-biomedical-sciences/summer-undergraduate-research-program",
    secondarySourceUrl: "https://med.nyu.edu/research/vilcek-institute-graduate-biomedical-sciences/summer-undergraduate-research-program/admissions",
    featuredOnHome: true,
  },
  {
    id: "case-cansur-2027",
    title: "Case Western Reserve Cancer-focused Summer Undergraduate Research (CanSUR), 2027",
    organization: "Case Comprehensive Cancer Center",
    category: "Paid cancer research",
    audience: "Undergraduates interested in cancer research, medicine, and biomedical science",
    summary:
      "A 10-week mentored cancer research experience in Cleveland with a $5,000 stipend. Housing and travel allowances are available for selected participants.",
    eligibility: [
      "Undergraduate student at a college or university; U.S. citizen or permanent resident.",
      "Interested in biomedical, clinical, behavioral, or social sciences and able to participate in the summer research program.",
    ],
    applicationChecklist: [
      "Submit the application through the InfoReady portal linked from the official program page, including transcripts and responses to three essay questions.",
      "Provide contact information for two references, including one science teacher or professor, and rank five preferred mentors. References may be contacted for more information.",
    ],
    deadline: "January 15, 2027 at 5:00 p.m. ET",
    deadlineAt: "2027-01-15T17:00:00-05:00",
    sourceUrl: "https://case.edu/cancer/training-education/cansur",
    secondarySourceUrl: "https://case.edu/cancer/training-education/cansur/application-instructions",
    featuredOnHome: true,
  },
  {
    id: "iowa-bsurp-2027",
    title: "Iowa Biomedical Scholars Summer Undergraduate Research Program (BSURP), 2027",
    organization: "University of Iowa",
    category: "Paid biomedical research",
    audience: "Biological-sciences undergraduates who will have completed sophomore or junior year",
    summary:
      "A full-time, 10-week residential research program, expected May 24–July 30, 2027. Iowa anticipates a stipend of at least $5,500, dormitory housing, up to $500 for travel, and a $500 food allowance.",
    eligibility: [
      "U.S. citizen or permanent resident majoring in a biological science at an accredited four-year college or university; completed sophomore or junior year before the program.",
      "Commit full time for the program's duration. Students with limited research experience and an interest in graduate school are encouraged to apply.",
    ],
    applicationChecklist: [
      "Complete the online application, upload an academic transcript including Fall 2026 grades when available, and rank graduate programs matching your research interests.",
      "Provide contact information for two faculty members familiar with your skills and aptitudes, particularly in biological sciences, so they can submit recommendation letters.",
    ],
    deadline: "February 1, 2027 · closing time not published",
    deadlineAt: "2027-02-01T23:59:59-06:00",
    sourceUrl: "https://grad.uiowa.edu/biomedical-scholars-summer-undergraduate-research-program",
    secondarySourceUrl: "https://webapps1.healthcare.uiowa.edu/ISURP/",
    featuredOnHome: true,
  },
  {
    id: "fred-hutch-surp-2027",
    title: "Fred Hutch Summer Undergraduate Research Program (SURP), 2027",
    organization: "Fred Hutch Cancer Center",
    category: "Paid biomedical and public-health research",
    audience: "Undergraduates entering the summer before their final year, semester, or quarter",
    summary:
      "Nine weeks of full-time research in Seattle, June 21–August 20, 2027, with $7,304 before taxes and up to $450 in round-trip travel support. Participants pay for housing, meals, and local transportation.",
    eligibility: [
      "Entering the summer before the final year, semester, or quarter of undergraduate study; the 2027 form specifies graduation in December 2027 or May/June 2028. Strong science background or related interests required.",
      "The main page lists U.S. citizenship or permanent residence. The program FAQ also describes F-1 students with CPT and J-1 students with Academic Training authorization; confirm your eligibility with program staff if relying on these routes or DACA status, because funding can change annually.",
      "Available for the entire June 21–August 20 program.",
    ],
    applicationChecklist: [
      "Submit the online application, a current transcript (unofficial accepted), a one-page research-interests and career-goals statement, and a 200-word reflection about overcoming a challenge.",
      "Identify up to three faculty mentors and explain your research interests. Provide one required recommender and optionally a second; letters are due January 15, 2027 at midnight PST.",
    ],
    deadline: "January 8, 2027 at midnight PST · letters due January 15 at midnight PST",
    deadlineAt: "2027-01-09T00:00:00-08:00",
    sourceUrl: "https://www.fredhutch.org/en/education-training/undergraduate-students/summer-undergraduate-research-program.html",
    secondarySourceUrl: "https://www.fredhutch.org/en/education-training/undergraduate-students/summer-undergraduate-research-program/faqs.html",
    featuredOnHome: true,
  },
  {
    id: "mayo-surf-2027",
    title: "Mayo Clinic Summer Undergraduate Research Fellowship (SURF), 2027",
    organization: "Mayo Clinic College of Medicine and Science",
    category: "Biomedical research · PhD and MD-PhD pathway",
    audience: "Undergraduates at U.S. colleges who will have completed sophomore year",
    summary:
      "A full-time, 10-week laboratory research fellowship in Jacksonville, Scottsdale, or Rochester, June 1–August 6, 2027. Participants must begin June 1 and work at least 40 hours weekly.",
    eligibility: [
      "Currently enrolled at an accredited U.S. college or university; completed sophomore year before the program; cumulative GPA of at least 3.0. Students who will have earned their first bachelor's degree before the program are ineligible.",
      "Seriously considering a biomedical research career through a PhD or MD-PhD.",
      "International students enrolled full time at a U.S. institution may apply, but must obtain required employment authorization through their institution. Mayo Clinic does not sponsor visas for SURF.",
    ],
    applicationChecklist: [
      "Use Mayo's admissions portal; select the Graduate School of Biomedical Sciences and Summer Undergraduate Research Fellowship. Only one application per season is allowed.",
      "After submitting the application, upload a one- to two-page career-goals statement and unofficial transcripts from every college attended in Supplemental Items and Documents.",
      "Request two recommendation letters from research mentors or science instructors through the portal. Review all supplemental requirements before the deadline.",
    ],
    deadline: "February 3, 2027 · closing time not published",
    deadlineAt: "2027-02-03T23:59:59-05:00",
    sourceUrl: "https://college.mayo.edu/academics/biomedical-research-training/summer-undergraduate-research-fellowship-surf/application-process/",
    secondarySourceUrl: "https://mccms.elluciancrmrecruit.com/Apply/Account/Login",
    featuredOnHome: true,
  },
  {
    id: "mayo-crisp-2027",
    title: "Mayo Clinic Clinical Research Internship Study Program (CRISP), 2027",
    organization: "Mayo Clinic College of Medicine and Science",
    category: "Paid clinical research internship",
    audience: "College students and eligible recent graduates exploring healthcare and research",
    summary:
      "A clinical research internship, June 1–August 6, 2027, with a $3,500 stipend and approximately 20 hours weekly. Mandatory orientation, weekly lectures, and final presentations are in person; participants cover housing and transportation.",
    eligibility: [
      "At least 18 by the start; GPA of at least 3.5; completed freshman year; currently enrolled at an accredited U.S. college or university, or graduated within 13 months of the start date. A limited number of exceptional graduate students may qualify.",
      "Applicants already matriculated in a professional degree such as MD, DO, DDS, PharmD, or PhD, and applicants who completed two CRISP summers, are ineligible.",
      "U.S. citizens, permanent residents, refugees, asylees, and foreign nationals who do not require visa sponsorship now or in the future may apply. F-1 students should confirm their institution's work-authorization requirements; acceptance does not guarantee authorization.",
    ],
    applicationChecklist: [
      "Use Mayo's admissions portal; select Office of Non-Clinical Education Programs and Clinical Research Internship Study Program, then create a Mayo Clinic College of Medicine and Science Experience Application.",
      "After submitting, provide a healthcare/research-career essay of no more than 500 words, unofficial college transcripts with GPA, a recent CV or résumé, and one recommendation letter.",
      "Submit a video response using the program's prompt and guidelines (no more than two minutes), an accessible video link, and a 16-digit ORCID identifier in Supplemental Items and Documents.",
    ],
    deadline: "January 15, 2027 at 11:59 p.m. EST",
    deadlineAt: "2027-01-15T23:59:59-05:00",
    sourceUrl: "https://college.mayo.edu/academics/non-clinical-education/clinical-research-internship-study-program-florida/application-process/",
    secondarySourceUrl: "https://college.mayo.edu/academics/non-clinical-education/clinical-research-internship-study-program-florida/",
    featuredOnHome: true,
  },
  {
    id: "rockefeller-surf-2027",
    title: "Rockefeller Chemers Neustein Summer Undergraduate Research Fellowship (SURF), 2027",
    organization: "The Rockefeller University",
    category: "Paid biomedical research",
    audience: "College sophomores and juniors studying life or physical sciences",
    summary:
      "Ten weeks of laboratory research in New York City, June 7–August 13, 2027, with a $6,500 stipend. Free housing is provided for students who cannot commute.",
    eligibility: [
      "College sophomore or junior majoring in the life or physical sciences; international students may apply.",
      "Participate in the 10-week summer research program. Laboratory placement is arranged centrally; applicants are not expected to secure their own lab.",
    ],
    applicationChecklist: [
      "Complete the official online application and upload a CV or résumé and a personal statement of no more than two single-spaced pages covering academic background, scientific interests, research experience if any, career goals, and your contribution to and benefit from SURF.",
      "Upload a scanned official transcript from every college or university attended as an unencrypted PDF; unofficial transcripts are not accepted.",
      "Arrange two recommendation letters, preferably from professors or research mentors, and ensure all required materials arrive by February 1. State laboratory or research-area preferences in the application.",
    ],
    deadline: "February 1, 2027 · all materials; closing time not published",
    deadlineAt: "2027-02-01T23:59:59-05:00",
    sourceUrl: "https://www.rockefeller.edu/education-and-training/surf/application-information/",
    secondarySourceUrl: "https://surfapplication.rockefeller.edu/",
    featuredOnHome: true,
  },
  {
    id: "cincinnati-childrens-surf-2027",
    title: "Cincinnati Children’s Summer Undergraduate Research Fellowship (SURF), 2027",
    organization: "Cincinnati Children’s Hospital Medical Center",
    category: "Paid biomedical research",
    audience: "Students who will be undergraduates in Fall 2027 and are interested in research or medicine",
    summary:
      "Ten weeks of full-time, in-person research in Cincinnati, paid at $13 per hour. Participants arrange their own housing and health insurance.",
    eligibility: [
      "Will be an undergraduate freshman, sophomore, junior, or senior in Fall 2027; GPA of at least 3.0; U.S. citizen or permanent resident with an interest in biomedical research or medicine.",
      "International applicants must live in Cincinnati, attend a Cincinnati-area college, hold an F-1 visa, and obtain their own CPT authorization; contact the program to confirm this route.",
      "Available for a 40-hour weekly research commitment. Selected participants provide vaccination records and pass an in-person pre-employment urine drug screen.",
    ],
    applicationChecklist: [
      "Complete the eligibility quiz and online application, including career/research essays, a current résumé, and an official or unofficial transcript showing your name.",
      "Arrange one required recommendation letter before submitting; at most two letters are accepted. Identify up to three potential faculty mentors in the application.",
      "Follow the updated 2027 instructions: do not contact faculty before or during initial selection. Return to the application and press the final submit button by the deadline; submission is not automatic.",
    ],
    deadline: "February 1, 2027 at 5:00 p.m. EST",
    deadlineAt: "2027-02-01T17:00:00-05:00",
    sourceUrl: "https://www.cincinnatichildrens.org/education/research/surf/apply",
    secondarySourceUrl: "https://www.cincinnatichildrens.org/education/research/surf/program",
    featuredOnHome: true,
  },
  {
    id: "ucsf-srtp-2027",
    hasStipend: true,
    title: "UCSF Summer Research Training Program (SRTP), 2027",
    organization: "University of California San Francisco",
    category: "Biomedical research · PhD pathway",
    audience: "Current undergraduates planning a life- or health-sciences PhD",
    summary:
      "Research in San Francisco, May 30–August 7, 2027, with a summer stipend, public-transportation support, round-trip travel, housing, and program health insurance. Participants must live in the provided housing.",
    eligibility: [
      "Currently enrolled undergraduate who will not earn a bachelor’s degree by the end of Spring 2027; at least four semesters or six quarters of undergraduate study before the program.",
      "U.S. citizen or permanent resident at a four-year U.S. college or university, including U.S. territories. The program page says DACA/AB540 applicants should contact staff about possible eligibility; international students are ineligible.",
      "Plan to pursue a PhD in a UCSF life- or health-sciences discipline and participate in the full program. The FAQ excludes professional-school career goals; prior research experience is needed to be competitive.",
    ],
    applicationChecklist: [
      "Submit the online application and personal statement, two recommendation letters, and college transcripts; copies or unofficial transcripts are accepted when applying, with official transcripts required after admission.",
      "Indicate research interests and potential mentors in the application; do not contact faculty directly for placement.",
      "Apply early: the main page and FAQ timeline list 11:59 p.m. PST, but another FAQ answer says 11:58 p.m. PST on the same date. Confirm the cutoff with the program before relying on the final minute.",
    ],
    deadline: "February 1, 2027 · published cutoff differs: 11:58 / 11:59 p.m. PST",
    deadlineAt: "2027-02-01T23:58:00-08:00",
    sourceUrl: "https://graduate.ucsf.edu/academics/srtp",
    secondarySourceUrl: "https://graduate.ucsf.edu/academics/srtp/srtp-faq",
    featuredOnHome: true,
  },
  {
    id: "jax-summer-student-program-2027",
    title: "Jackson Laboratory Summer Student Program, 2027",
    organization: "The Jackson Laboratory",
    category: "Paid genetics and genomics research",
    audience: "Full-time undergraduates with at least one semester remaining after the summer",
    summary:
      "Ten weeks of mentored research with a $7,500 stipend. Bar Harbor, Maine runs June 5–August 13; Farmington, Connecticut runs May 31–August 8. Review each campus's housing arrangements; Farmington is nonresidential.",
    eligibility: [
      "At least 18 when participating, enrolled full time as an undergraduate, with at least one semester remaining before graduation; U.S. citizen or lawful permanent resident. High-school seniors are no longer eligible.",
      "Commit 40 hours weekly in person for the full program, including seminars and journal clubs; no concurrent job, internship, or summer classes.",
    ],
    applicationChecklist: [
      "Submit both the NSF ETAP application and the JAX application reached through ETAP; saving a draft is insufficient.",
      "Provide two recommendations, an unofficial transcript (first-year students also need a high-school transcript), CV or résumé, recent STEM coursework, ranked research interests, and four short answers of at most 3,000 characters each.",
    ],
    deadline: "January 25, 2027 at 5:00 p.m. ET",
    deadlineAt: "2027-01-25T17:00:00-05:00",
    sourceUrl: "https://www.jax.org/education-and-learning/high-school-students-and-undergraduates/learn-earn-and-explore/admission",
    secondarySourceUrl: "https://etap.nsf.gov/award/8517/opportunity/12073",
    featuredOnHome: true,
  },
  {
    id: "mayo-rochester-college-volunteer-spring-2027",
    title: "Mayo Clinic Rochester College Volunteers, Spring 2027",
    organization: "Mayo Clinic · Rochester, Minnesota",
    category: "Hospital volunteering · patient and visitor support",
    audience: "Currently enrolled college students able to serve weekly in Rochester",
    summary:
      "Applications for the February–May session are accepted November 30–December 7. Capacity is limited; applicants need to attend virtual orientation in mid-December and service-area training after onboarding.",
    eligibility: [
      "Currently enrolled in college or university and available in Rochester, Minnesota for a regularly scheduled weekly shift of at least two hours throughout the session.",
      "Complete identity verification, photograph and fingerprint requirements for the Minnesota background check, plus Mayo's separate Certiphi background check.",
    ],
    applicationChecklist: [
      "Complete the official online application during the session's application window; incomplete or late applications are not accepted.",
      "Attend required orientation, complete onboarding requirements, and attend service-area training before placement. Confirm further requirements through the official application.",
    ],
    deadline: "Closed · December 7, 2026 · closing time not published",
    deadlineAt: "2026-12-07T23:59:59-06:00",
    sourceUrl: "https://www.mayoclinic.org/about-mayo-clinic/volunteers/minnesota/how-to-apply/college-volunteers",
    secondarySourceUrl: "https://volunteer.mayoclinic.org/custom/527/volunteer_home",
    featuredOnHome: true,
  },
  {
    id: "pd-soros-fellowship-2027",
    title: "Paul & Daisy Soros Fellowships for New Americans, 2027",
    organization: "Paul & Daisy Soros Fellowships for New Americans",
    category: "Graduate and professional-school fellowship",
    audience: "Eligible immigrants and children of immigrants starting or continuing graduate or professional study",
    summary:
      "The 2027 fellowship application is closed. The next application is expected to open in April 2027; check the official source for the next cycle.",
    eligibility: [
      "Age 30 or younger on October 29, 2026, and meet the program’s specific New American criteria for immigrants or children of immigrants; read the official eligibility rules for your circumstances.",
      "Have a bachelor’s degree by fall 2027 and plan full-time enrollment in an accredited U.S. graduate or professional degree during 2027–28. You must not have begun the third year of the degree being funded by the application deadline.",
      "Executive, certificate, post-baccalaureate, and joint bachelor’s/master’s programs awarding both degrees simultaneously are ineligible.",
    ],
    applicationChecklist: [
      "Submit the online application, résumé or CV, two essays, relevant transcripts, and any test scores required for admission to the degree being funded.",
      "Register three to five recommenders; at least three recommendations and all application materials must arrive by the same 2 p.m. ET deadline.",
    ],
    deadline: "October 29, 2026 at 2:00 p.m. ET",
    deadlineAt: "2026-10-29T14:00:00-04:00",
    sourceUrl: "https://pdsoros.org/application-process/",
    secondarySourceUrl: "https://pdsoros.org/eligibility/",
    featuredOnHome: true,
  },
];

function nowHasPassed(deadlineAt: string) {
  return Date.now() > new Date(deadlineAt).getTime();
}

export function getOpenNowOpportunities() {
  return openOpportunities
    .filter(
      (opportunity) => !opportunity.requiresCampusConfirmation && !opportunity.applicationUnavailableReason &&
        (!opportunity.deadlineAt || !nowHasPassed(opportunity.deadlineAt)),
    )
    .sort((a, b) => {
      const aDeadline = a.deadlineAt ? new Date(a.deadlineAt).getTime() : Number.POSITIVE_INFINITY;
      const bDeadline = b.deadlineAt ? new Date(b.deadlineAt).getTime() : Number.POSITIVE_INFINITY;
      return aDeadline - bDeadline;
    });
}

export function getHomeOpenOpportunities() {
  return getOpenNowOpportunities()
    .filter((opportunity) => opportunity.featuredOnHome)
    .slice(0, 3);
}

export function getNominationOpportunities() {
  return openOpportunities.filter((opportunity) => opportunity.requiresCampusConfirmation &&
    (!opportunity.deadlineAt || !nowHasPassed(opportunity.deadlineAt)));
}

export function getUnavailableOpportunities() {
  return openOpportunities.filter((opportunity) => opportunity.applicationUnavailableReason &&
    (!opportunity.deadlineAt || !nowHasPassed(opportunity.deadlineAt)));
}
