// /schemas/workout.ts

import { defineType, defineField } from "sanity";

export default defineType({
  name: "workout",
  title: "Workout",
  type: "document",
  fields: [
    defineField({
      name: "userId",
      title: "User ID (Clerk)",
      type: "string",
      description: "Clerk user ID for identifying the user",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "date",
      title: "Date",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "duration",
      title: "Duration (seconds)",
      type: "number",
      description: "Workout duration in seconds",
      validation: (Rule) => Rule.min(0).required(),
    }),
    defineField({
      name: "exercises",
      title: "Exercises",
      type: "array",
      of: [
        defineField({
          name: "exerciseItem",
          title: "Exercise Item",
          type: "object",
          fields: [
            defineField({
              name: "exercise",
              title: "Exercise",
              type: "reference",
              to: [{ type: "exercise" }],
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "sets",
              title: "Sets",
              type: "array",
              of: [
                defineField({
                  name: "set",
                  title: "Set",
                  type: "object",
                  fields: [
                    defineField({
                      name: "reps",
                      title: "Reps",
                      type: "number",
                      validation: (Rule) => Rule.min(1),
                    }),
                    defineField({
                      name: "weight",
                      title: "Weight",
                      type: "number",
                      description: "Weight used in exercise",
                      validation: (Rule) => Rule.min(0),
                    }),
                    defineField({
                      name: "unit",
                      title: "Unit",
                      type: "string",
                      options: {
                        list: [
                          { title: "Kilograms (kg)", value: "kg" },
                          { title: "Pounds (lbs)", value: "lbs" },
                        ],
                        layout: "radio",
                      },
                      initialValue: "kg",
                    }),
                  ],
                  preview: {
                    select: {
                      reps: "reps",
                      weight: "weight",
                      unit: "unit",
                    },
                    prepare({ reps, weight, unit }) {
                      return {
                        title: `Set • ${reps ?? "?"} reps`,
                        subtitle: weight
                          ? `${weight}${unit || ""}`
                          : "Bodyweight",
                      };
                    },
                  },
                }),
              ],
            }),
          ],
          preview: {
            select: {
              title: "exercise.name",
              sets: "sets",
            },
            prepare({ title, sets }) {
              return {
                title: title || "Unnamed exercise",
                subtitle: sets
                  ? `${sets.length} set${sets.length > 1 ? "s" : ""}`
                  : "No sets",
              };
            },
          },
        }),
      ],
    }),
  ],

  preview: {
    select: {
      media: "image",
      date: "date",
      duration: "duration",
      exercises: "exercises",
    },
    
    prepare({media, date, duration, exercises }) {
      const formattedDate = date
        ? new Date(date).toLocaleDateString()
        : "No date";
      const totalExercises = exercises ? exercises.length : 0;
      const durationMin = duration ? Math.floor(duration / 60) : 0;

      return {
        title: `Workout • ${formattedDate}`,
        subtitle: `${durationMin} min • ${totalExercises} exercises`,
        media: media,
      };
    },
  },
});
