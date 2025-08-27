// /schemas/exercise.ts

import { defineType, defineField } from "sanity";

export default defineType({
  name: "exercise",
  title: "Exercise",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Name",
      type: "string",
      validation: (Rule) => Rule.required().min(2).max(100),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "difficulty",
      title: "Difficulty",
      type: "string",
      options: {
        list: [
          { title: "Beginner", value: "beginner" },
          { title: "Intermediate", value: "intermediate" },
          { title: "Advanced", value: "advanced" },
        ],
        layout: "radio",
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "videoUrl",
      title: "Video URL",
      type: "url",
      validation: (Rule) => Rule.uri({ allowRelative: false }),
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "icon",
      title: "Icon",
      type: "string",
      description:
        "Enter an icon name from react-native-vector-icons (e.g., 'dumbbell', 'run', 'heart')",
    }),
    defineField({
      name: "isActive",
      title: "Is Active?",
      type: "boolean",
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "difficulty",
      media: "image",
      icon: "icon",
    },
    prepare({ title, subtitle, media, icon }) {
      return {
        title,
        subtitle: icon ? `${subtitle} • ${icon}` : subtitle,
        media,
      };
    },
  },
});
