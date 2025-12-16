import { Router } from "express";
import { deleteMovies, getById, getMovies, postMovies, putMovies } from "../controller/movies.controller.js";
const MovieRouter = Router()

MovieRouter.get("/movies",getMovies)
MovieRouter.get("/movies/:id",getById)
MovieRouter.post("/movies",postMovies)
MovieRouter.put("/movies/:id",putMovies)
MovieRouter.delete("/movies/:id",deleteMovies)
export {MovieRouter}