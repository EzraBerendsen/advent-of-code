// use std::collections::HashSet;
// use std::fs::File;
// use std::io::Read;
//
// fn main() {
//     let mut f = File::open("input").unwrap();
//     let mut buffer = String::new();
//
//     f.read_to_string(&mut buffer).unwrap();
//     let mut newline_index = 0;
//     let mut tuples: Vec<(usize, usize)> = vec![];
//     for (i, line) in buffer.lines().enumerate() {
//         if line.is_empty() {
//             newline_index = i;
//             break;
//         }
//         let range: Vec<&str> = line.split("-").collect();
//         let start = range.get(0).unwrap().parse::<usize>().unwrap();
//         let end = range.get(1).unwrap().parse::<usize>().unwrap();
//
//         tuples.push((start, end));
//     }
//
//     let mut result = 0;
//     for line in buffer.lines().collect::<Vec<_>>()[newline_index + 1..].iter() {
//         let num = line.parse::<usize>().unwrap();
//
//         for t in tuples.iter() {
//             if num >= t.0 && num <= t.1 {
//                 result += 1;
//
//                 break;
//             }
//         }
//     }
//
//     println!("{}", result);
// }


use std::fs::File;
use std::io::Read;


// part b
fn main() {
    let mut f = File::open("test-input").unwrap();
    let mut buffer = String::new();

    f.read_to_string(&mut buffer).unwrap();
    let mut tuples: Vec<(usize, usize)> = vec![];
    for line in buffer.lines() {
        if line.is_empty() {
            break;
        }

        let range: Vec<&str> = line.split("-").collect();
        let start = range.get(0).unwrap().parse::<usize>().unwrap();
        let end = range.get(1).unwrap().parse::<usize>().unwrap();

        tuples.push((start, end));
    }

    tuples.sort();

    println!("{:?}", tuples);

    let mut result = 0;
    for tuple in tuples.iter() {
        let mut start = tuple.0;
        let mut end = tuple.1;
        // (3, 5),
        // (16, 20)
        // (10, 14),
        // (12, 18),
        for t in tuples.iter() {
            if tuple.0 < t.1 {
                if tuple.1 > t.1 {
                    start = t.1;
                }
            }
        }

        result += end - start;
    }

    println!("{}", result);
}
