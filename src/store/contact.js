import { create } from "zustand";
import { sanityClient } from "../api/sanity";
import { buildData } from "../utils/buildData";

export const useContactStore = create((set) => ({
  // People come only from Sanity; /contact hides the section while this is empty
  contacts: buildData("contacts", []),

  // Refetches on every visit, so a change published in the Studio appears
  // without a new build.
  fetchContacts: async () => {
    try {
      const data = await sanityClient.fetch(`
        *[_type == "contactPerson" && defined(name) && defined(image.asset)
          && !(_id in path("drafts.**"))]
          | order(coalesce(order, 9999) asc, _createdAt asc){
          _id, name, location, image
        }
      `);
      set({ contacts: data || [] });
    } catch (error) {
      // Keeps whatever list is already on the page
      console.error("Contact people not loaded:", error.message);
    }
  },
}));
