export default async function ProductDetail({ params, }
    : { 
        params:{
            productoId: string;
        };
    }) {
    const { productoId } = await params;

    return <h1>Producto {productoId}</h1>;
}