export const validate = (schemas) => {
    return (req, res, next) => {

        const validated = {};

        for (const key of ["body", "params", "query"]) {

            if (!schemas[key]) continue;

            const result = schemas[key].safeParse(req[key]);

            if (!result.success) {
                return res.status(400).json({
                    message: "Validation Error",
                    errors: result.error.issues.map(issue => ({
                        field: `${key}.${issue.path.join(".")}`,
                        message: issue.message
                    }))
                });
            }

            validated[key] = result.data;
        }

        req.validated = validated;

        next();
    };
};