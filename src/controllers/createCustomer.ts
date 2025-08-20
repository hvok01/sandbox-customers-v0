export async function createCustomerController(req, res) {
  try {
    const { db } = req.app;

    const { name, email, phone, address } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Name is required." });
    }

    if (!email) {
      return res.status(400).json({ message: "Email is required." });
    }

    if (!phone) {
      return res.status(400).json({ message: "Phone is required." });
    }

    if (!address) {
      return res.status(400).json({ message: "Address is required." });
    }

    const existingCustomer = await db.collection("sandboxcollection").findOne({
      email: email.toLowerCase(),
    });

    if (existingCustomer) {
      return res.status(400).json({ message: "Customer already exists!" });
    }

    const result = await db.collection("sandboxcollection").insertOne({
      name,
      email,
      phone,
      address,
    });

    if (result.acknowledged) {
      res.status(200).json({ message: "Customer created" });
    } else {
      throw new Error("Customer not created.");
    }
  } catch (error) {
    res.status(500).json({ error: error.toString() });
  }
}
