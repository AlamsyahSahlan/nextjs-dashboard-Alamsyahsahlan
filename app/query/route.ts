// import postgres from 'postgres';

// const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

// async function listInvoices() {
// 	const data = await sql`
//     SELECT invoices.amount, customers.name
//     FROM invoices
//     JOIN customers ON invoices.customer_id = customers.id
//     WHERE invoices.amount = 666;
//   `;

// 	return data;
// }

// export async function GET() {
//   return Response.json({
//     message:
//       "Uncomment this file and remove this line. You can delete this file when you are finished.",
//   });
//   // try {
//   // 	return Response.json(await listInvoices());
//   // } catch (error) {
//   // 	return Response.json({ error }, { status: 500 });
//   // }
// }
import postgres from "postgres";

export async function GET() {
  console.log("POSTGRES_URL:", process.env.POSTGRES_URL);

  const DATABASE_URL = process.env.POSTGRES_URL;

  if (!DATABASE_URL) {
    return new Response(
      JSON.stringify({ error: "POSTGRES_URL tidak ditemukan!" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  const sql = postgres(DATABASE_URL, { ssl: "require" });

  try {
    const invoices = await sql`
      SELECT invoices.amount, customers.name
      FROM invoices
      JOIN customers ON invoices.customer_id = customers.id
      WHERE invoices.amount = 666;
    `;
    return new Response(JSON.stringify(invoices), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: "Kueri gagal", details: err }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}

//     message:
//       'Uncomment this file and remove this line. You can delete this file when you are finished.',
//   });
//   // try {
//   // 	return Response.json(await listInvoices());
//   // } catch (error) {
//   // 	return Response.json({ error }, { status: 500 });
//   // }
// }
