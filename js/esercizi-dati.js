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
        { name: "Programming II", exercises: [
                {
                    title: "Buggyprime 2",
                    filename: "buggyprime-2.c",
                    language: "c",
                    code:
`// to compile: gcc -g -std=c99 -w buggyprime.c -lm

#include <stdio.h>
#include <stdlib.h>
#include <math.h>

/* takes an array of integers and its size, and returns sum of elements */
long long sum(int*arr, int n);

/* returns an array containing the first n prime numbers */
int* getprimes(int n);

/* returns true if the given inger is prime, false otherwise */
int isprime(int x);

int main(int argc, char**argv) {
    
    int n = 10; /* default */
    if (argc == 2) {
        n = atoi(argv[1]);
    }
    
    int *primes = getprimes(n);
    
    long long s = sum(primes,n);
    printf("The sum of the first %d primes is %lld\\n",n,s);

    free(primes);
    return 0;
}

long long sum(int*arr, int n) {
    int i;
    long long total = 0;
    for(i = 0; i<n; i++) {
        total += arr[i];
    }
    return total;
}

int* getprimes(int n) {
    int *result = (int*)malloc(sizeof(int)*n);
    int i = 0; /* number of primes found so far */
    int x = 2; /* current number to be tested */
    
    while(i < n) {
        if (isprime(x)) {
            result[i] = x;
            i++;
        }
        x++;
    }
    return result;
}

int isprime(int x) {
    if(x == 2)
        return 1;
    if(x % 2 == 0) {
        return 0;
    }
    for(int i = 3; i <= sqrt(x); i+=2) {
        if(x % i == 0) {
            return 0;
        }
    }
    return 1;
}                            
    
    
    
                     
`
                }
            ,
                {
                    title: "Buggyprime",
                    filename: "buggyprime.c",
                    language: "c",
                    code:
`// to compile: gcc -g -std=c99 -w buggyprime.c -lm

#include <stdio.h>
#include <stdlib.h>
#include <math.h>

/* takes an array of integers and its size, and returns sum of elements */
int sum(int*arr, int n);

/* returns an array containing the first n prime numbers */
int* getprimes(int n);

/* returns true if the given inger is prime, false otherwise */
int isprime(int x);

int main(int argc, char**argv) {
    
    int n = 10; /* default */
    if (argc == 2) {
        n = atoi(argv[2]);
    }
    
    int *primes = getprimes(n);
    
    int s = sum(primes,n);
    printf("The sum of the first %d primes is %d\\n",n,s);
    
    return 0;
}

int sum(int*arr, int n) {
    int i, total;
    for(i = 0; i<n; i++) {
        total =+ arr[i];
    }
    return total;
}

int* getprimes(int n) {
    int result[n];
    int i = 0; /* number of primes found so far */
    int x = 2; /* current number to be tested */
    
    while(i < n) {
        if (isprime(x)) {
            result[i] = x;
            i++;
            x++;
        }
    }
    return result;
}

int isprime(int x) {
    
    if(x % 2 == 0) {
        return 0;
    }
    for(int i = 3; i <= sqrt(x); i+=2) {
        if(x % i == 0) {
            return 0;
        }
    }
    return 1;
}                            
    
    
    
                     `
                }
            ,
                {
                    title: "Libro",
                    filename: "libro.c",
                    language: "c",
                    code:
`#include <stdio.h>
#include <time.h>
#define MAXA 102
#define MAXT 200
#define MAXL 1000000
#define MAXU 50

typedef enum {CARTACEO,DIGITALE} Tipolibro;

typedef struct libro {
    char autore[MAXA];
    char titolo[MAXT];
    int pagine;
    double prezzo;
    Tipolibro tipolibro;
    union {
        char url[MAXU];
        int peso;
    } extra;

} Libro, *Libroptr;


Libro modifica1(Libro l, double perc){
    l.prezzo = l.prezzo + perc/100*l.prezzo; 
    return l;   
}

void modifica2(Libroptr lptr, double perc){
    lptr->prezzo  = lptr->prezzo + perc/100*lptr->prezzo;   
}

Libro Biblioteca[MAXL];

int main() {
    Libro L1 = {"mioautore","miotitolo",23,10.5,DIGITALE,"www.libri.com/456873"};
    printf("autore: %s, titolo: %s, pagine: %d, prezzo %lf\\n",L1.autore,L1.titolo,L1.pagine,L1.prezzo);
    
    if(L1.tipolibro == DIGITALE) printf("extra: %s\\n",L1.extra.url);
    else printf("extra: %d\\n",L1.extra.peso);
    Biblioteca[15] = L1;


    
    Libro* Lptr = &L1;
    printf("Dimensione di un libro: %ld bytes\\n",sizeof(L1));
    printf("Pagine: %d\\n",Lptr->pagine);
    
    clock_t inizio = clock();
    for(int i = 0; i<MAXL; i++)
        Biblioteca[i] = modifica1(Biblioteca[i],10);
    clock_t fine = clock();
    double durata = ((double)(fine-inizio))/CLOCKS_PER_SEC;
    printf("Durata metodo1: %lf sec\\n",durata);

    inizio = clock();
    for(int i = 0; i<MAXL; i++)
        modifica2(&Biblioteca[i],10);
    fine = clock();
    durata = ((double)(fine-inizio))/CLOCKS_PER_SEC;
    printf("Durata metodo2: %lf sec\\n",durata);



    return 0;
}

`
                }
            ,
                {
                    title: "Liste",
                    filename: "liste.c",
                    language: "c",
                    code:
`#include <string.h>
#include <stdlib.h>
#include "list-rec.h"

// Ritorna una lista contenente tutti i numeri interi compresi tra @m ed @n, estremi inclusi.
ListNodePtr fromTo_rec(int m, int n) {
    if (m > n) return NULL;
    ListNodePtr res = malloc(sizeof(ListNode));
    res->data = m;
    res->next = fromTo_rec(m+1, n);
    return res;
}

// Conta il numero di occorrenze di @x nella lista @lp, in modo iterativo.
int occurrences_rec(ListNodePtr lp, int x) {
    if (lp == NULL) return 0;
    return (lp->data == x) + occurrences_rec(lp->next, x);
}

// Ritorna true se tutti gli elementi nella lista @lp1 compaiono nello stesso ordine anche nella lista @lp2.
_Bool included_rec(ListNodePtr l1p, ListNodePtr l2p) {
    if (l1p == NULL) return 1;
    if (l2p == NULL) return 0;

    if (l1p->data == l2p->data) return included_rec(l1p->next, l2p->next);
    return included_rec(l1p, l2p->next);
}

// Aggiunge il numero @x in fondo ad una lista @lp non vuota.
void append_rec(ListNodePtr lp, int x) {
    if (lp->next == NULL) {
        lp->next = malloc(sizeof(ListNode));
        lp->next->data = x;
        lp->next->next = NULL;
    } else append_rec(lp->next, x);
}

// Ritorna una nuova lista con gli elementi di @lp in ordine inverso.
ListNodePtr reverse_rec(ListNodePtr lp) {
    if (lp == NULL) return NULL;
    ListNodePtr res = reverse_rec(lp->next);
    append_rec(res, lp->data);
    return res;
}

// Ritorna la lista i cui elementi sono le somme a coppie degli elementi corrispondenti di due liste @lp1 e @lp2 di uguale lunghezza ricorsiva.
ListNodePtr zipSum_rec(ListNodePtr lp1, ListNodePtr lp2) {
    if (lp1 == NULL) return NULL;
    ListNodePtr res = malloc(sizeof(ListNode));
    res->data = lp1->data + lp2->data;
    res->next = zipSum_rec(lp1->next, lp2->next);
    return res;
}

// Data una stringa di caratteri @str crea dinamicamente un array di caratteri di pari lunghezza di 0 e 1.
char *binarizza(char *str) {
    int len = strlen(str);
    char *res = malloc(sizeof(char)*len);
    int i;
    for (i=0; i<len; i++) res[i] = str[i]%2 ? '0' : '1';
    return res;
}

// Verifica se il risultato di binarizza è palindromo.
int conv_palindroma(char *str) {
    int len = strlen(str);
    char *bin = binarizza(str);
    int res = 1, i;
    for (i=0; i<len-1-i; i++) if (bin[i] != bin[len-1-i]) res = 0;
    free(bin);
    return res;
}
`
                }
            ,
                {
                    title: "Sort",
                    filename: "sort.c",
                    language: "c",
                    code:
`#include <stdio.h>
#include <stdlib.h>
#include <time.h>
#include <string.h>

#define MAXA 100
#define MAXT 200

typedef struct libro {
    char autore[MAXA];
    char titolo[MAXT];
    int pagine;
    double prezzo;

} Libro, *Libroptr;


/* Selection sort generica */
typedef int (*Primadi)(void* base, int i, int j);
typedef void (*Scambia)(void* base, int i, int j);

void selection_sort_gen(void* a, int n, Primadi pd, Scambia sc) {
    int i,j,min;
    for(i = 0; i < n-1; i++) {
        min = i;
        for(j = i+1; j < n; j++) if(pd(a,j,min)==1) min = j;
        sc(a,i,min);
    }                          
} 

int primadi_libro(void* base, int i, int j) {
    Libroptr a = (Libroptr) base;
    if(a[i].prezzo<a[j].prezzo) return 1;
    if(a[i].prezzo==a[j].prezzo) return 0;
    return -1;
}

void scambia_libro(void* base, int i, int j) {
    Libroptr a = (Libroptr) base;
    Libro temp = a[i]; 
    a[i] = a[j];
    a[j] = temp;
}     



/* Selection sort specifica */
void selection_sort(Libroptr a, int n) {
    int i,j,min;
    Libro temp;
    for(i = 0; i < n-1; i++) {
        min = i;
        for(j = i+1; j < n; j++) {
            if(a[j].prezzo < a[min].prezzo) {
                min = j;
            }
        }
        temp = a[i];
        a[i] = a[min];
        a[min] = temp;
    }                          
} 

/* quicksort generica, implementata sotto */
void quicksort(void* base, int lo, int hi, Primadi pd, Scambia sc);

/* per usare qsort di stdlib */
int compare_libro(const void * a, const void * b) {
    Libroptr mya = (Libroptr)a;
    Libroptr myb = (Libroptr)b;
    return mya->prezzo - myb->prezzo;
}

double random_double(double min, double max) {
    // Generate a random number between 0 and RAND_MAX
    double scale = rand() / (double) RAND_MAX;
    
    // Scale to your desired range
    return min + scale * (max - min);
}

int main() {
    int i;
    int n = 100;
    clock_t start, end;
    double delta;

    Libroptr bib = (Libroptr)malloc(n*sizeof(Libro));
    if(!bib) { printf("malloc error\\n"); exit(1); }

    for(i = 0; i < n; i++) bib[i].prezzo = random_double(10.,100.);

    printf("Prima:\\n");
    for(i = 0; i < n; i++) printf("%.2f ",bib[i].prezzo);
    printf("\\n\\n");

    start = clock();

    // ALTERNATIVE DI ORDINAMENTO: decommentare una a scelta
    // selection_sort(bib,n);
    selection_sort_gen(bib,n,&primadi_libro,&scambia_libro);
    // quicksort(bib, 0, n-1, primadi_libro, scambia_libro); 
    // qsort(bib,n,sizeof(Libro),compare_libro);


    end = clock();
    delta = ((double)(end-start)*1.0/CLOCKS_PER_SEC);
    printf("Durata: %lf secondi\\n\\n",delta);
   
    printf("Dopo:\\n");
    for(i = 0; i < n; i++) printf("%.2f ",bib[i].prezzo);
    printf("\\n\\n");
   
    free(bib);
}













/* quicksort generica */
int partition(void* base, int lo, int hi, Primadi pd, Scambia sc) {
    int p = hi;
    int i = lo;
    int j = hi-1;
    while(1) {
        while(i<=j && pd(base,i,p) >= 0) i++;
        while(i<=j && pd(base,p,j) >= 0) j--;
        if(i>j) {
            sc(base,i,p);
            return i;
        }
        sc(base,i,j);    
    }
}
void quicksort(void* base, int lo, int hi, Primadi pd, Scambia sc) {
    if(lo < 0 || hi <= lo) return;
    int p = partition(base,lo,hi,pd,sc);
    quicksort(base,lo,p-1,pd,sc);
    quicksort(base,p+1,hi,pd,sc);
}    


/* esempi di Primadi e Scambia con altri tipi */

int primadi_int(void* base, int i, int j) {
    int* a = (int*) base;
    if(a[i]<a[j]) return 1;
    if(a[i]==a[j]) return 0;
    return -1;
}

void scambia_int(void* base, int i, int j) {
    int* a = (int*) base;
    int temp = a[i]; 
    a[i] = a[j];
    a[j] = temp;
}

int primadi_string(void* base, int i, int j) {
    char** a = (char**) base;
    return strcmp(a[j],a[i]);
}

void scambia_string(void* base, int i, int j) {
    char** a = (char**) base;
    char* temp = a[i]; 
    a[i] = a[j];
    a[j] = temp;
}     



`
                }
            ] },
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
