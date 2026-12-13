export interface CompanyInfo {
  name: string;
  legalName: string;
  tagline: string;
  secondaryTagline: string;
  domain: string;
  websiteUrl: string;
  emails: {
    primary: string;
    enquiry: string;
    ceo: string;
    gmail: string;
  };
  phone: {
    display: string;
    raw: string;
    countryCode: string;
    whatsappUrl: string;
    secondary: {
      display: string;
      raw: string;
      countryCode: string;
    };
  };
  social: {
    linkedin?: string;
    instagram?: string;
    youtube?: string;
    facebook?: string;
  };
  brandColors: {
    navy: string;
    teal: string;
    lightTeal: string;
    amber: string;
  };
}

export const COMPANY: CompanyInfo = {
  name: "IraSoft Technologies",
  legalName: "IraSoft Technologies",
  tagline: "Engineering Technology for Business Growth",
  secondaryTagline: "Innovate • Automate • Transform",
  domain: "irasofttech.in",
  websiteUrl: "https://irasofttech.in",
  emails: {
    primary: "enquiry@irasofttech.in",
    enquiry: "enquiry@irasofttech.in",
    ceo: "ceo@irasofttech.in",
    gmail: "irasofttechnologies@gmail.com",
  },
  phone: {
    display: "+91 76709 43285",
    raw: "+917670943285",
    countryCode: "+91",
    whatsappUrl:
      "https://wa.me/917670943285?text=Hello%20IraSoft%20Technologies%2C%20I%20would%20like%20to%20discuss%20a%20project.",
    secondary: {
      display: "+91 82470 30301",
      raw: "+918247030301",
      countryCode: "+91",
    },
  },
  social: {
    linkedin: "https://www.linkedin.com/company/irasoft-tech/",
    instagram: "https://www.instagram.com/irasofttechnologies/",
    youtube: "https://www.youtube.com/@IraSoftTechnologies",
    facebook: "https://www.facebook.com/profile.php?id=61597001245485",
  },
  brandColors: {
    navy: "#142B4A",
    teal: "#159B9A",
    lightTeal: "#EAF7F6",
    amber: "#F59E0B",
  },
};

