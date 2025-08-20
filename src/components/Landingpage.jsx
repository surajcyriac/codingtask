import React, { useReducer, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
const drag = () => uuidv4();

const formReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_FIELD':
      const newField = {
        id: drag(),
        type: action.name.type,
        label: action.name.label,
        value: '',
      };
      const updatedSteps = [...state.steps];
      updatedSteps[state.currentStep] = [...updatedSteps[state.currentStep], newField];
      return { ...state, steps: updatedSteps };
    case 'remove_fields':
      const stepsAfterDelete = [...state.steps];
      stepsAfterDelete[state.currentStep] = stepsAfterDelete[state.currentStep].filter(
        (field)=>field.id !== action.name.Id
      );
      return { ...state, steps: stepsAfterDelete };
    default:
      return state;
  }
  };
const initialState = {  steps: [[]],
  currentStep: 0,
};

const App = () => {
  const [state, dispatch] = useReducer(formReducer, initialState);
  const [movedfields, setmovedfields] = useState(null);

  const Field = [
    { id: 'text', name: 'Text Input' },
    { id: 'email', name: 'Email Input' },
    { id: 'textarea', name: 'Text Area' },
    { id: 'phone', name: 'Phone no' },
   ];
   const handleDragStart = (e, fieldType) => {
    setmovedfields(fieldType);
  };
  const draging = (e) => {
    e.preventDefault();
    };
  const handleDrop = (e) => {
    e.preventDefault();
    if (movedfields) {
      dispatch({
      type: 'ADD_FIELD',
      name: {       
       type: movedfields.id,
      label: movedfields.name,
      }, });
      setmovedfields(null);
     }
  };
  const FormField = ({ field, onDelete }) => {
    let component;
    const commonClasses = `form-control `;
    switch (field.type) {
      case 'text':
        component = (
          <input
          className={commonClasses}
          placeholder={field.label}
          type="text"
            value={field.value}
          />
        );
        break;
    case 'email':
        component = (
          <input
            className={commonClasses}
            placeholder={field.label}
            value={field.value}
          ></input>)
break;
     case 'textarea':
        component = (
          <textarea
            className={commonClasses}
            rows="2"
            placeholder={field.label}
            value={field.value}
          ></textarea>
         );
         break;
      case 'phone':
        component = (
          <input
            className={commonClasses}
            placeholder={field.label}
            value={field.value}
          ></input>
          
         );
        break;
      default:
        break;
    }

    return (
      <div className="card my-3 position-relative">
        <div className="card-body">
          <label className="form-label text-capitalize">{field.label}</label>
          {component}
          <button
              onClick={() => onDelete(field.id)}
              className="btn btn-danger btn-sm position-absolute top-0 end-0 m-2"
            aria-label="Delete field"
          > X
          </button>
         </div>
        </div>
    );
  };

  const renderForm = () => {
    const dragsteps = state.steps[state.currentStep];

    return (
      <div className="w-100 p-4">
        <h2 className="text-dark mb-4">Form Creator</h2>
        {dragsteps.length > 0 ? (
          <div className="g-3">
            {dragsteps.map((field) => (
                <FormField
                key={field.id}
                field={field}
              onDelete={(id) =>dispatch({type:'remove_fields',name:{Id: id }})}
              />
            ))}
          </div>
        ) : ( <p className="text-muted">Drag fields here</p>
        )}
        </div>
    );
  };

  return (
      <div className="container-fluid min-vh-100 bg-light py-4">
      <div className="row g-4">
      <div className="col-md-4 p-4 bg-white rounded shadow-sm d-flex flex-column">
          <h2 className="text-dark mb-4">Fields</h2>
          <div className="d-grid gap-3">
            {Field.map((field) => (
              <div
                key={field.id}
                draggable="true"
                onDragStart={(e) => handleDragStart(e, field)}
                className="btn btn-primary py-3 px-5 rounded shadow-sm cursor-grab"
              >  {field.name}
              </div>
            ))}
          </div>
        </div>

        <div className="col-md-8 d-flex flex-column align-items-center">
          <div
            className=" w-100 p-4 border border-dashed border-secondary rounded-3 bg-light d-flex flex-column align-items-center justify-content-center text-center"
            onDragOver={draging}
            onDrop={handleDrop}          >
            {renderForm()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
