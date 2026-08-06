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
        { name: "Computer Architecture", exercises: [
                {
                    title: "7 Takebit",
                    filename: "7_takebit.asm",
                    language: "assembly",
                    code:
` .globl _start

.text
_start:
    li x5, 0x00000000
    li x6, 0xFFFFFFFF

    addi x7, x0, 0x3f  # Crea una "bit mask" da 6 bit
    slli x7, x7, 11    # Shift la mask verso i bit [16-11]
    and  x28, x5, x7   # x28 ha i bit [16-11] uguale a x5 (altri = 0)

    slli x7, x7, 15    # sposta la mascara "sopra" i bit [31-26]
    xori x7, x7, -1    # inverte i bit (NOT bit a bit)
    and  x6, x6, x7    # "Zero out" bit [31-26] di x6

    slli x28, x28, 15  # sposto i bit da x5 salvati in x28
    or   x6, x6, x28   # carico i bit nelle posizioni [31-26] di x6

exit:
    addi x17, x0, 10  # call number 10 = exit
    ecall

`
                }
            ,
                {
                    title: "7 Takebit",
                    filename: "7_takebit.asm",
                    language: "assembly",
                    code:
` .globl _start

.text
_start:
    li x5, 0x00000000
    li x6, 0xFFFFFFFF

    addi x7, x0, 0x3f  # Crea una "bit mask" da 6 bit
    slli x7, x7, 11    # Shift la mask verso i bit [16-11]
    and  x28, x5, x7   # x28 ha i bit [16-11] uguale a x5 (altri = 0)

    slli x7, x7, 15    # sposta la mascara "sopra" i bit [31-26]
    xori x7, x7, -1    # inverte i bit (NOT bit a bit)
    and  x6, x6, x7    # "Zero out" bit [31-26] di x6

    slli x28, x28, 15  # sposto i bit da x5 salvati in x28
    or   x6, x6, x28   # carico i bit nelle posizioni [31-26] di x6

exit:
    addi x17, x0, 10  # call number 10 = exit
    ecall

`
                }
            ] },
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
