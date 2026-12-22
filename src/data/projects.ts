import { clientWork } from "./client-work";
import { internshipWork } from "./internship-work";
import { personalWork } from "./personal-work";

/** Shown in this order. Edit the three files above to change a project. */
export const projects = [...clientWork, ...personalWork, ...internshipWork];
export { clientWork, personalWork, internshipWork };
