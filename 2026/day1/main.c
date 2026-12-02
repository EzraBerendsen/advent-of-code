#include <fcntl.h>
#include <stdint.h>
#include <stdio.h>
#include <sys/mman.h>
#include <sys/stat.h>

#define BITS 20
#define CAP (1u << BITS)                 /* must exceed 2x distinct values */

static uint64_t keys[CAP];               /* value + 1, 0 = empty slot */
static uint32_t cnts[CAP];
static uint64_t tv[3];                   /* top 3 values ... */
static uint32_t tc[3];                   /* ... and their counts, desc */

static inline void bump(uint64_t v) {
    uint32_t h = (uint32_t)((v * 0x9E3779B97F4A7C15ull) >> (64 - BITS));
    while (keys[h] && keys[h] != v + 1) h = (h + 1) & (CAP - 1);
    keys[h] = v + 1;
    uint32_t c = ++cnts[h];

    int i = 2;
    while (i >= 0 && !(tc[i] && tv[i] == v)) i--;
    if (i < 0) {
        if (c <= tc[2]) return;
        i = 2, tv[2] = v;
    }
    tc[i] = c;
    for (; i > 0 && tc[i - 1] < c; i--) {
        uint64_t x = tv[i]; tv[i] = tv[i - 1]; tv[i - 1] = x;
        uint32_t y = tc[i]; tc[i] = tc[i - 1]; tc[i - 1] = y;
    }
}

int main(int argc, char **argv) {
    int fd = open(argc > 1 ? argv[1] : "input.txt", O_RDONLY);
    struct stat st;
    if (fd < 0 || fstat(fd, &st)) return perror("input"), 1;
    const unsigned char *p = mmap(0, st.st_size, PROT_READ, MAP_PRIVATE, fd, 0),
                        *end = p + st.st_size;

    uint64_t n = 0; int in = 0;
    for (; p < end; p++) {
        unsigned d = *p - '0';
        if (d < 10) n = n * 10 + d, in = 1;
        else if (in) bump(n), n = 0, in = 0;
    }
    if (in) bump(n);

    uint64_t r = 1;
    for (int i = 0; i < 3; i++) if (tc[i]) r *= tv[i];
    printf("%llu\n", (unsigned long long)r);
}
