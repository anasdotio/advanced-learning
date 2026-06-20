import fs from "fs";
export const getFiles = (req, res) => {
  const files = fs.readdirSync("./workspace/src");

  res.status(200).json({ files });
};

export const getContent = (req, res) => {
  const { fileName } = req.params;

  const content = fs.readFile(
    `./workspace/src/${fileName}`,
    "utf-8",
    (err, data) => {
      if (err) {
        console.error(err);
        return;
      }
      res.status(200).json({ content: data });
    },
  );
};

export const updateContent = (req, res) => {
  const { content } = req.body;

  const { fileName } = req.params;

  fs.writeFile(`./workspace/src/${fileName}`, content, "utf-8", (err, data) => {
    if (err) {
      console.error(err);
      return;
    }
    res.status(200).json({ content: data });
  });
};
