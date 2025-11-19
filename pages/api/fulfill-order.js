/*
POST /api/fulfill-order
Body: {order: {id, items, shipping}}
This endpoint is a template that demonstrates:
 - validating a webhook secret
 - sending order to supplier API (replace with the supplier you choose)
 - responding with supplier order id
*/
export default async function handler(req,res){
  if(req.method!=='POST') return res.status(405).end()
  const secret = process.env.ORDERS_WEBHOOK_SECRET || 'change_me'
  const auth = req.headers['x-orders-secret'] || ''
  if(auth !== secret) return res.status(403).json({error:'forbidden'})
  const {order} = req.body
  // TODO: call supplier API here; this is a template.
  // Example: fetch supplier order endpoint with process.env.SUPPLIER_API_KEY
  console.log('Received order:', order)
  // Mock supplier response:
  return res.status(200).json({ok:true, supplierOrderId:'SUPPLIER-MOCK-12345'})
}
