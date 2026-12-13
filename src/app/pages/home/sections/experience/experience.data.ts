export interface ExperienceHighlight {
  label: string;
  text: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  highlights?: readonly ExperienceHighlight[];
}

export const EXPERIENCES: readonly Experience[] = [
  {
    role: $localize`:@@experience.role1:Software Engineering Intern`,
    company: $localize`:@@experience.company1:Splice Group`,
    period: $localize`:@@experience.period1:Nov 2025 - Present`,
    description: $localize`:@@experience.description1:Software engineering and support for road monitoring systems. I focus on back-end development, building the APIs that connect the equipment to the server, along with automation, Linux infrastructure and technical documentation.`,
    highlights: [
      {
        label: $localize`:@@experience.splice.embeddedSoftware.label:Embedded software`,
        text: $localize`:@@experience.splice.embeddedSoftware.text:Developed software in C and C++ for embedded equipment.`,
      },
      {
        label: $localize`:@@experience.splice.embeddedLinux.label:Embedded Linux`,
        text: $localize`:@@experience.splice.embeddedLinux.text:Set up and configured Linux devices for remote operation, including high-performance embedded hardware.`,
      },
      {
        label: $localize`:@@experience.splice.backend.label:Back-end`,
        text: $localize`:@@experience.splice.backend.text:Developed REST APIs in Go for communication with embedded equipment, applying Clean Code, Clean Architecture and SOLID. I also maintain and improve specific parts of the existing back-end.`,
      },
      {
        label: $localize`:@@experience.splice.frontend.label:Front-end`,
        text: $localize`:@@experience.splice.frontend.text:Build and maintain interfaces with Angular and AngularJS.`,
      },
      {
        label: $localize`:@@experience.splice.legacy.label:Legacy systems`,
        text: $localize`:@@experience.splice.legacy.text:Restructured and organized data exports, improving traceability.`,
      },
      {
        label: $localize`:@@experience.splice.packaging.label:Packaging`,
        text: $localize`:@@experience.splice.packaging.text:Build Debian packages (.deb) regularly to distribute software to Linux devices.`,
      },
      {
        label: $localize`:@@experience.splice.automation.label:Automation`,
        text: $localize`:@@experience.splice.automation.text:Write Python scripts for internal tasks and team workflows.`,
      },
      {
        label: $localize`:@@experience.splice.documentation.label:Documentation`,
        text: $localize`:@@experience.splice.documentation.text:Write technical memos and procedure manuals used directly by the production line.`,
      },
    ],
  },
  {
    role: $localize`:@@experience.role2:Junior Pricing Analyst`,
    company: $localize`:@@experience.company2:Sorocaba Refrescos (Coca-Cola)`,
    period: $localize`:@@experience.period2:Mar 2025 - Nov 2025`,
    description: $localize`:@@experience.description2:Analytical work on pricing: financial reports, monthly closings and task automation. Command-line work and data handling.`,
  },
  {
    role: $localize`:@@experience.role3:Administrative Assistant`,
    company: $localize`:@@experience.company3:Sorocaba Refrescos (Coca-Cola)`,
    period: $localize`:@@experience.period3:Jan 2023 - Mar 2025`,
    description: $localize`:@@experience.description3:Data analysis and reporting with Power BI, R, advanced Excel and Power Pivot on top of SAP data, plus automation of recurring tasks.`,
  },
  {
    role: $localize`:@@experience.role4:IT Support Apprentice`,
    company: $localize`:@@experience.company4:Sorocaba Refrescos (Coca-Cola)`,
    period: $localize`:@@experience.period4:Apr 2022 - Jan 2023`,
    description: $localize`:@@experience.description4:User and access management (Active Directory, Microsoft 365 admin center), remote support, software installation and machine maintenance, SAP ERP support and hardware inventory control. First contact with Linux.`,
  },
];
