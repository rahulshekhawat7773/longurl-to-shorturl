
const Url = require("../models/urlmodel");
const shortid = require("shortid");

// == Create Short URL ===

const createShortUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;

    if (!originalUrl) {
      return res.json({
        success: false,
        message: "Original URL is required",
      });
    }

    // Generate short ID
    const shortUrl = shortid.generate();

    const newUrl = await Url.create({
      originalUrl,
      shortUrl,
    });

    
    // Success response
    return res.json({
      success: true,
      message: "Short URL created successfully",
      data: newUrl,
    });
  } catch (error) {
    console.error("Error creating short URL:", error);

    return res.json({
      success: false,
      message: "Failed to create short URL",
      error: error.message,
    });
  }
};


// == Redirect to Original URL ==
const redirectToOriginalUrl = async (req, res) => {
  try {
    const { shortUrl } = req.params;

    const url = await Url.findOne({ shortUrl });

    if (!url) {
      return res.json({
        success: false,
        message: "Short URL not found",
      });
    }

    return res.redirect(url.originalUrl);
  } catch (error) {
    console.error(error);

    return res.json({
      success: false,
      message: "Failed to redirect to original URL",
      error: error.message,
    });
  }
};
// == gets all short URLs ===

// const getAllShortUrls = async (req, res) => {
//     try {

//     const usrls = await Url.find().short({createdAt: -1});

//     return res.json({
//         success: true,
//         message: "All short URLs retrieved successfully",
//         data: usrls,
//     });
//     } catch (error) {
//         console.error("Error retrieving all short URLs:", error);
//         return res.json({
//             success: false,
//             message: "Failed to retrieve all short URLs",
//             error: error.message,
//         });
//     }


// }

// == delete short URL ===

// const deleteShortUrl = async (req, res) => {

//     try {
//         const {id} = req.params;

//         const url = await Url.findByIdAndDelete(id);

//         if(!url) {
//             return res.json({
//                 success: false,
//                 message: "Short URL not found",
//             });
//         }
//         return res.json({
//             success: true,
//             message: "Short URL deleted successfully",
//         });
//     } catch (error) {
//         console.error("Error deleting short URL:", error);
//         return res.json({
//             success: false,
//             message: "Failed to delete short URL",
//             error: error.message,
//         });
//     }

// }

module.exports = {
  createShortUrl,
  redirectToOriginalUrl,
//   getAllShortUrls,
//   deleteShortUrl
};

