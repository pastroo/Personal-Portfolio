/*
 * UNITO EXERCISES DATA
 * =====================
 * All years, subjects and solved exercises live here.
 * To add an exercise, just add an object inside the right subject's
 * "exercises" array, shaped like this:
 *
 * {
 *     title: "Exercise name",       // shown on the card
 *     filename: "exercise1.c",      // shown at the top of the terminal
 *     language: "c",                // label only, e.g. "c", "java", "python"
 *     code: `the code goes here, line by line`
 * }
 *
 * Note the backtick ` around the code: it lets you write multiple lines
 * without typing \n by hand. Nothing else needs to change: unito.html
 * reads this file on its own and builds the menu, subjects and exercises
 * automatically.
 */

const UNITO_DATA = {
    "Year 1": [
        { name: "Mathematical Analysis", exercises: [] },
        { name: "Computer Architecture", exercises: [] },
        { name: "Fundamentals of Computer Science", exercises: [] },
        { name: "English Language I", exercises: [] },
        { name: "Discrete Mathematics, Algebra and Geometry", exercises: [] },
        {
            name: "Programming I",
            exercises: [
                {
                    title: "Example: sum of two numbers (demo)",
                    filename: "example_sum.c",
                    language: "c",
                    code:
`#include <stdio.h>

int main(void) {
    int a, b;

    printf("Enter two numbers: ");
    scanf("%d %d", &a, &b);

    printf("Sum: %d\\n", a + b);

    return 0;
}`
                }
            ]
        },
        { name: "Programming II", exercises: [] },
        { name: "Operations Research", exercises: [] }
    ],

    "Year 2": [
        { name: "Algorithms and Data Structures", exercises: [] },
        { name: "Databases", exercises: [] },
        { name: "Law and Privacy for Computer Science", exercises: [] },
        { name: "Elements of Probability and Statistics", exercises: [] },
        { name: "Mathematical Logic", exercises: [] },
        { name: "Principles of Object-Oriented Programming", exercises: [] },
        { name: "Operating Systems", exercises: [] }
    ],

    "Year 3": [
        { name: "Programming III", exercises: [] },
        { name: "Final Exam", exercises: [] },
        { name: "Networks and Network Security", exercises: [] },
        { name: "Intelligent Systems", exercises: [] },
        { name: "Internship", exercises: [] },
        { name: "Software Application Development", exercises: [] },
        { name: "Web Technologies", exercises: [] }
    ]
};
