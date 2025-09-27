import Reduceredux, { initialState } from "./Reduceredux"
import {createStore} from 'redux';

export const store=createStore(Reduceredux,initialState);