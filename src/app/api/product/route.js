/**
 * @openapi
 * /api/product:
 *   post:
 *     summary: Crear un nuevo producto
 *     description: Agrega un nuevo producto a la lista
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Monitor
 *               price:
 *                 type: integer
 *                 example: 200
 *     responses:
 *       201:
 *         description: Producto agregado correctamente
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Producto agregado
 *                 product:
 *                   type: object
 *                   properties:
 *                     name:
 *                       type: string
 *                       example: Monitor
 *                     price:
 *                       type: integer
 *                       example: 200
 *       400:
 *         description: Nombre y precio son requeridos
 *       500:
 *         description: Error en la solicitud
 */
export async function POST(req) {
    try {
      const body = await req.json();
      
      if (!body.name || !body.price) {
        return Response.json({ message: "Nombre y precio son requeridos" }, { status: 400 });
      }
  
      return Response.json({ message: "Producto agregado", product: body }, { status: 201 });
    } catch (error) {
      return Response.json({ message: "Error en la solicitud" }, { status: 500 });
    }
}
