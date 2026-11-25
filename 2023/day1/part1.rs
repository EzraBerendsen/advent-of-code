use std::{fs::File, io::Read};

fn main() -> Result<()> {
    let mut file = File::open("input.txt")?;
    let mut contents = String::new();
    file.read_to_string(&mut contents)?;

    for line in contents.split('\n').into_iter() {
        for char in line.split('').into_iter() {

        }
    }

    Ok(())
}
