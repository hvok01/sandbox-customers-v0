import { ObjectId } from "mongodb";

export async function getCustomerController(req, res) {
  try {
    const { db } = req.app;

    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ message: "Customer ID is required." });
    }

    const parsedId = ObjectId.createFromHexString(id);
    // new ObjectId
    const result = await db
      .collection("sandboxcollection")
      .findOne({ _id: parsedId });

    if (!result) {
      return res.status(404).json({ message: "Customer not found. " });
    }

    res.status(200).json({ message: "Customer retrieved", customer: result });
  } catch (error) {
    res.status(500).json({ error: error.toString() });
  }
}
