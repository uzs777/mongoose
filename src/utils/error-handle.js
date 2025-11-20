import { ApiError } from "./custom-error.js";

export default (err, _req, res, _next) => {
    if (!err instanceof ApiError || !err.statusCode) {
        console.log('tvar kozini och error kevotiyu lox qara mol togirla ', err);
        return res.statusCode(500).send({
            statusCode: 500,
            message: 'internal server error '
        });
    }
    return res.statusCode(err.statusCode).send({
        statusCode: err.statusCode,
        message: err.message
    });
}