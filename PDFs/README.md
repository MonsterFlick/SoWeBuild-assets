# SoWeBuild — Master PDFs Index

This folder (`PDFs/`) is the **single master index** for all agency PDFs without duplicating files. Every PDF lives in its own structured folder, and all links below use **relative paths** so they work on any system (Windows, macOS, Linux, or GitHub).

## 1. Service Packages
| Document | PDF | HTML Source |
| :--- | :--- | :--- |
| Website Development Package (₹40,000 for 3 Years) | [Website_Development_Package_40k.pdf](../pdf-templates/packages/website-development-40k/Website_Development_Package_40k.pdf) | [package.html](../pdf-templates/packages/website-development-40k/package.html) |
| Social Media & Local Growth Package (₹30,000/Month) | [Social_Media_Local_Growth_Package_30k.pdf](../pdf-templates/packages/social-media-local-growth/Social_Media_Local_Growth_Package_30k.pdf) | [package.html](../pdf-templates/packages/social-media-local-growth/package.html) |
| Website Design & Development | [website-design-development-package.pdf](../pdf-templates/packages/website-design-development/website-design-development-package.pdf) | [package.html](../pdf-templates/packages/website-design-development/package.html) |
| Software Development | [Software_Development.pdf](../pdf-templates/packages/software-development/Software_Development.pdf) | [package.html](../pdf-templates/packages/software-development/package.html) |
| AI Automation | [AI_Automation.pdf](../pdf-templates/packages/ai-automation/AI_Automation.pdf) | [package.html](../pdf-templates/packages/ai-automation/package.html) |
| Standard Social Media & Meta Ads | [social-media-meta-ads-package.pdf](../pdf-templates/packages/social-media-meta-ads/social-media-meta-ads-package.pdf) | [package.html](../pdf-templates/packages/social-media-meta-ads/package.html) |
| Premium Social Media & Meta Ads | [premium-social-media-meta-ads-package.pdf](../pdf-templates/packages/premium-social-media-meta-ads/premium-social-media-meta-ads-package.pdf) | [package.html](../pdf-templates/packages/premium-social-media-meta-ads/package.html) |

## 2. Service Catalogue & Pricing
| Document | PDF | HTML Source |
| :--- | :--- | :--- |
| Complete Service Pricing | [Complete_Service_Pricing.pdf](../Service_Catalogue/Complete_Service_Pricing.pdf) | [Complete_Service_Pricing.html](../Service_Catalogue/Complete_Service_Pricing.html) |

## 3. Sales & Proposals
| Document | PDF | HTML Source |
| :--- | :--- | :--- |
| Proposal Template | [Proposal_Template.pdf](../Sales_Documents/Proposal_Template.pdf) | [Proposal_Template.html](../Sales_Documents/Proposal_Template.html) |
| Quotation Template | [Quotation_Template.pdf](../Sales_Documents/Quotation_Template.pdf) | [Quotation_Template.html](../Sales_Documents/Quotation_Template.html) |
| Marketing Space Real Estate Proposal | [Marketing_Space_Real_Estate_Proposal.pdf](../Sales_Documents/Marketing_Space_Real_Estate_Proposal.pdf) | — |
| Project Proposal, Terms & NDA | [Project_Proposal_Terms_NDA.pdf](../Sales_Documents/Project_Proposal_Terms_NDA.pdf) | — |

## 4. Client Documents
| Document | PDF | HTML Source |
| :--- | :--- | :--- |
| Terms & Conditions | [Terms_Conditions.pdf](../Client_Documents/Terms_Conditions.pdf) | [Terms_Conditions.html](../Client_Documents/Terms_Conditions.html) |
| Client Onboarding | [Client_Onboarding.pdf](../Client_Documents/Client_Onboarding.pdf) | [Client_Onboarding.html](../Client_Documents/Client_Onboarding.html) |
| Project Brief | [Project_Brief.pdf](../Client_Documents/Project_Brief.pdf) | [Project_Brief.html](../Client_Documents/Project_Brief.html) |

## 5. Careers & Hiring
| Document | PDF | HTML Source |
| :--- | :--- | :--- |
| Sales Intern / Sales Partner JD | [Sales_Intern_JD.pdf](../Careers/Sales_Intern_JD.pdf) | [Sales_Intern_JD.html](../Careers/Sales_Intern_JD.html) |

---

## Rebuilding a PDF (No Duplicate in `PDFs/`)
Run `build-pdf.cjs` with only the source HTML and destination structured PDF path (omit the 3rd `centralName` argument):

```bash
node pdf-templates/scripts/build-pdf.cjs Careers/Sales_Intern_JD.html Careers/Sales_Intern_JD.pdf
```
