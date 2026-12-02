
export const Student =  (props) => {
  return (
    <div className="student">
        <table>
            <tr><th>NAME</th>{props.name}<td></td></tr>
            <tr><th>AGE</th><td>{props.age}</td></tr>
            <tr><th>Maritial Status</th><td>{props.isMarried?"Yes":"No"}</td></tr>

            
        </table>
    
    </div>
  )
}
                         