import {createStore} from "redux";
const INTIAL_VALUE = {
  counter:0,
  privacy:false
}
const counterReduser = (store=INTIAL_VALUE,action) => {
  if(action.type === "INCREMENT")
  {
    return {...store,counter:store.counter+1};
  }
  else if(action.type === "DECREMENT")
  {
    return {...store,counter:store.counter-1};
  }
  else if(action.type === "ADD")
  {
    return {...store,counter:store.counter+Number(action.payload.num)};
  }
  else if(action.type === "SUB")
  {
    return {...store,counter:store.counter-Number(action.payload.num)};
  }
  else if(action.type === "PRIVACY")
  {
    return {...store,privacy:!store.privacy};
  }
  return store;
} 
const counterStore = createStore(counterReduser);
export default counterStore;