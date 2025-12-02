import { connectDB } from "../../../lib/db";
import { Product } from "../../../models/product";

// DELETE product
export async function DELETE(req, context) {
  await connectDB();

  const { id } = await context.params; // 👈 FIX: params must be awaited!

  const deleted = await Product.findByIdAndDelete(id);

  if (!deleted) {
    return new Response(JSON.stringify({ message: "Not found" }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    });
  }

  return new Response(JSON.stringify({ message: "Deleted successfully" }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

// UPDATE product
export async function PUT(req, context) {
  await connectDB();

  const { id } = await context.params; // 👈 FIX: params must be awaited!
  const data = await req.json();

  const updated = await Product.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });

  if (!updated) {
    return new Response(JSON.stringify({ message: "Not found" }), {
      status: 404,
      headers: { "Content-Type": "application/json" },
    });
  }

  return new Response(JSON.stringify(updated), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
