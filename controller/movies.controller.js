import fs from "fs";
import path from "path";
const filePath = path.resolve("db/movies.json");

let movies = JSON.parse(fs.readFileSync(filePath, "utf-8"));


// GET
const getMovies = (req, res) => {
  try {
    if (!movies) {
      res.json({ message: "No movies found" });
    }
    return res.json(movies);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};


// GET BY ID
const getById = (req, res) => {
  try {
    const { id } = req.params;

    const findMovies = movies.find((m) => m.id == id);

    if (!findMovies) {
      return res.status(404).json({ message: "Movie not found" });
    }

    res.json(findMovies);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


// POST
const postMovies = (req, res) => {
  try {
    const newMovies = {
      id: Date.now(),
      ...req.body,
      rating: Number(parseFloat(Math.random() * 10 + 1).toFixed(2)),
      isAvailable: true,
    };

    movies.push(newMovies);
    fs.writeFileSync(filePath, JSON.stringify(movies, null, 4));
    res.status(200).json(newMovies);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};


// PUT
const putMovies = (req, res) => {
  try {
    const { title, genre, year, rating } = req.body;
    const { id } = req.params;
    const findMovies = movies.find((m) => m.id == id);
    if (!findMovies) {
      return res.status(404).json({ message: "Movies not found" });
    }
    findMovies.title = title;
    findMovies.genre = genre;
    findMovies.year = year;
    findMovies.rating = rating;

    fs.writeFileSync(filePath, JSON.stringify(movies, null, 4));

    res.json(findMovies);
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};


// DELETE
const deleteMovies = (req, res) => {
  try {
    const { id } = req.params;
    movies = movies.filter((u) => u.id != id);

    fs.writeFileSync(filePath, JSON.stringify(movies, null, 4));

    res.json({ message: "User deleted" });
  } catch {
    res.status(500).json({ error: "Server Error" });
  }
};

export { getMovies, getById, postMovies, putMovies, deleteMovies };
