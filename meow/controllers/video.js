import video from "../Modals/video.js";

export const uploadvideo = async (req, res) => {
  const { videotitle, filename, filepath, filetype, filesize, videochanel, uploader } = req.body;
  try {
    const file = new video({
      videotitle,
      filename,
      filepath,
      filetype,
      filesize,
      videochanel,
      uploader,
    });
    await file.save();
    return res.status(201).json("file uploaded successfully");
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
};

export const getallvideo = async (req, res) => {
  try {
    const files = await video.find();
    return res.status(200).send(files);
  } catch (error) {
    return res.status(500).json({ message: "Something went wrong" });
  }
};
