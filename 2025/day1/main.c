#include <stdlib.h>
#include <fcntl.h>
#include <stdio.h>
#include <string.h>
#include <unistd.h>

#define MAX_BUFFER 50000

int main(int argc, char **argv) {
    if (argc != 2) {
        exit(EXIT_FAILURE);
    }

    int file_fd = open(argv[1], O_RDONLY);
    if (file_fd == -1) {
        perror("open() failed");
        exit(EXIT_FAILURE);
    }

    char buf[MAX_BUFFER + 1];
    ssize_t total_read = 0;

    while (1) {
        ssize_t current_read = read(file_fd, buf + total_read, MAX_BUFFER - total_read);

        if (current_read == -1) {
            perror("read() failed");
            close(file_fd);
            exit(EXIT_FAILURE);
        }

        if (current_read == 0) {
            break;
        }

        total_read += current_read;

        if (total_read >= MAX_BUFFER) {
            break;
        }
    }
    if (close(file_fd) == -1) {
        perror("close() failed");
        exit(EXIT_FAILURE);
    }
    buf[total_read] = '\0';

    int dial = 50;
    int times = 0;

    char *buf_ptr = buf;
    char *line;
    while ((line = strtok(buf_ptr, "\n")) != NULL) {
        char direction = line[0];
        char line_num[5] = {0};
        int num_idx = 0;
        while (line[num_idx + 1] != '\0') {
            line_num[num_idx] = line[num_idx + 1];
            num_idx += 1;
        }
        line_num[num_idx] = '\0';
        long long N = atoll(line_num);

        long long hits = 0;

        if (direction == 'R') {
            int first = (100 - dial) % 100;
            if (first == 0) first = 100;          // first positive step to 0

            if (N >= first) {
                hits = 1 + (N - first) / 100;     // every extra 100 steps hits 0 again
            }

            dial = (dial + (int)(N % 100)) % 100; // final position
        } else { // 'L'
            int first = (dial == 0) ? 100 : dial; // steps to first 0 going left

            if (N >= first) {
                hits = 1 + (N - first) / 100;
            }

            dial = (dial - (int)(N % 100) + 100) % 100;
        }

        times += hits;
        buf_ptr = NULL;
    }

    printf("%d\n", times);
}
