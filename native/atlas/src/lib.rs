//! Experimental dependency-free geometry kernel. No image decoding.
#[derive(Debug, PartialEq, Eq)]
pub struct Region {
    pub x: u32,
    pub y: u32,
    pub width: u32,
    pub height: u32,
}

pub fn regions(width: u32, height: u32, frames: u32, columns: u32)
    -> Result<Vec<Region>, &'static str>
{
    if !(1..=512).contains(&width) || !(1..=512).contains(&height)
        || !(1..=64).contains(&frames) || !(1..=8).contains(&columns)
        || columns > frames
    {
        return Err("invalid sprite layout");
    }
    Ok((0..frames).map(|i| Region {
        x: (i % columns) * width,
        y: (i / columns) * height,
        width,
        height,
    }).collect())
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn row_major_and_no_padding() {
        let r = regions(32, 16, 9, 8).unwrap();
        assert_eq!(r.len(), 9);
        assert_eq!(r[8], Region { x: 0, y: 16, width: 32, height: 16 });
    }
    #[test]
    fn bounds() {
        assert!(regions(513, 16, 9, 8).is_err());
        assert!(regions(32, 16, 0, 8).is_err());
        assert!(regions(32, 16, 1, 2).is_err());
        assert_eq!(regions(512, 512, 64, 8).unwrap()[63].x, 3584);
    }
}
