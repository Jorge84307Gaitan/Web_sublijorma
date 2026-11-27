function Adminlayout ({children}){
    return (
        <div className="admin-Layout">
            <header>
                <h2>Sublijorma | Administración</h2>

            </header>
            <main>
                {children}
            </main>
        </div>
    );
}

export default Adminlayout;