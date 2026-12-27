export const extractErrorMessages = (error) => {
    if (!error) return null;

    if (error.response?.data) {
        const data = error.response.data;

        // Handle Zod validation error
        if (data.errors && Array.isArray(data.errors)) {
            return data.errors.map(err => err.message).join(', ');
        }

        // Handle single error
        if (data.message) {
            return data.message;
        }

        // Handle error field
        if (data.error) {
            return data.error;
        }
    }

    // Handle network error
    if (!error.response) {
        return 'Network error, please check your internet connection';
    }

    // General error
    if (error.message) {
        return error.message;
    }

    return 'Something went wrong. Please try again';
};