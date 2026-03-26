export default function Dasboard() {
    return (
        <div className="p-8 bg-gray-50 min-h-screen">

        <h1 className="text-3xl font-bold text-gray-800 mb-9">
            Resumen General
        </h1>

        < div className="grid grid-cols-1 md:grid-cols-3 gap-6">

         {/*Tarjeta 1 */}
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
            <h2 className="text-gray-500 text-sm font-semibold uppercase">Estudiantes Activos</h2>
            <p className="text-4xl font-bold text-gray-800 mt-2">124</p>
            </div>




            {/*Tarjeta 2 */}
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
            <h2 className="text-agray-500 text-sm font-semibold uppercase">Clases Completadas</h2>
            <p className="text-4xl font-bold text-gray-800 mt-2">89%</p>
            </div>



            {/* Tarjeta 3*/}
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-red-500">
            <h2 className="text-gray-500 text-sm font-semibold uppercase"></h2>
            <p className="text-4xl font-bold text-gray-800 mt-2">12</p>     
        </div>

       </div>
    
     </div>
    );
}