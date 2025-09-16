import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "../ui/button";

function CommonForm({formControls , formData, setFormData, onSubmit, buttonText}) {
  
    function renderInputByComponentType(getControlItem) {
     let element=null;
     const value= formData[getControlItem.name] || '';

     switch (getControlItem.componentType) {
        case "input":
            element= <Input type={getControlItem.type} 
                            placeholder={getControlItem.placeholder} 
                            name={getControlItem.type}
                            id={getControlItem.name} //here we have used name as id
                            value={value}
                            onChange={(e)=> setFormData({...formData, [getControlItem.name]: e.target.value})}
                            /> 
            break;
        case "default": 
            element= <Input type={getControlItem.type} 
                            placeholder={getControlItem.placeholder} 
                            name={getControlItem.type}
                            id={getControlItem.name} //here we have used name as id
                            onChange={(e)=> setFormData({...formData, [getControlItem.name]: e.target.value})}
                            
                            /> 
            break;
        
            case "textarea":
                    element = <Textarea placeholder={getControlItem.placeholder}
                                        name={getControlItem.name}
                                        id={getControlItem.name}
                                        value={value}
                                        onChange={(e)=> setFormData({...formData, [getControlItem.name]: e.target.value})}
                            
                                        />;
            break;


            case "select":
                element= <Select onValueChange={(value)=>setFormData({
                    ...formData, [getControlItem.name]: value
                })}   value={value} >
                                 <SelectTrigger className="w-full">
                                    <SelectValue placeholder={getControlItem.placeholder} />
                                 </SelectTrigger> 
                                
                                    <SelectContent>
                                        {getControlItem.options && 
                                            getControlItem.options.map((optionItem=> <SelectItem  key={optionItem.id}  value={optionItem.id}>
                                                                                        {optionItem.label}
                                                                                    </SelectItem>))
                }
                                    </SelectContent>                        
                        </Select>
            break;

                                               
    }
    return element;
}

    return (
        <form onSubmit={onSubmit} className="w-full max-w-md space-y-6">
            {/* Form contents go here */}
            <div className="flex flex-col gap-3">
                {formControls.map((controlItem) => (
                    <div className="grid w-full gap-1.5" key={controlItem.name}>
                        <Label className="mb-1">{controlItem.label}</Label>
                        {
                            renderInputByComponentType(controlItem)
                        }
                    </div>
                ))}
            </div>
            <Button type="submit" className="mt-2 w-full">{buttonText || 'Submit' }</Button>
        </form>
    );
}       

export default CommonForm;