import DropdownTreeSelect from "react-dropdown-tree-select";
import "react-dropdown-tree-select/dist/styles.css";

function App() {
  const data = [
    {
      label:"Colombia",
      children: [
        {
          label:"Bogota"
        },
        {
          label:"Medellin"
        }
      ]
    },
    {
      label:"Estados Unidos",
      children: [
        {
          label:"Los Angeles"
        },
        {
          label:"Miami"
        }
      ]
    }
  ]

  const onChange = (currentNode, selectedNodes) => {
    console.log(currentNode)
  }

  const onNodeToggle = (currentNode) => {
    console.log(currentNode)
  }

  return (
    <div className="flex w-full h-screen justify-center items-center">
      <div className="w-[400px] h-[200px]">
        <DropdownTreeSelect
          texts={
            {
              placeholder: "Seleccione una ciudad",
              noMatches: "No hay resultados"
            }
          }
          data={data}
          onChange={onChange}
          inlineSearchInput={true}
          onNodeToggle={onNodeToggle}
          className="hola"
          mode="hierarchical"
        />
      </div>
    </div>
  )
}
export default App;