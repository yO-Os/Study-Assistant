    import '../Style/Table.css'
export default function Table({table}){
    console.log(table);
    const isArray = Array.isArray(table);
    const hasData = isArray && table.length > 0;
    return <>
        <table>
            <thead>
                <tr>
                    <th>Topic</th>
                    <th>Number of Content</th>
                    <th>Mastered</th>
                    <th>Needs Practice</th>
                </tr>
            </thead>
            
    
    
                <tbody>
                    {!hasData ? (
                        <tr>
                            <td colSpan="4" style={{ textAlign: 'center' }}>{isArray ? "No data available" : "Error: Data is not a list"}</td>
                        </tr>
                    ) : (
                        table.map((item, index) => (
                            <tr key={index}>
                                <td>{item.title}</td>
                                <td>{item.numberOfCards}</td>
                                <td>{item.mastered || 0}</td>
                                <td>{item.needsPractice || 0}</td>
                            </tr>
                        ))
                    )}
                </tbody>
        </table>
        
        
    </>
}