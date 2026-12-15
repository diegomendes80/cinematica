import modalActionTypes from "./actionTypes";

export const openModalReview = () => {
  return {
    type: modalActionTypes.modalReview,
    payload: true,
  };
}

export const closeModalReview = () => {
  return {
    type: modalActionTypes.modalReview,
    payload: false,
  };
}

export const openModalLogSearch = () => {
  return {
    type: modalActionTypes.modalLogSearch,
    payload: true,
  };
}

export const closeModalLogSearch = () => {
  return {
    type: modalActionTypes.modalLogSearch,
    payload: false,
  };
}

export const openModalSearch = () => {
  return {
    type: modalActionTypes.modalSearch,
    payload: true,
  };
}

export const closeModalSearch = () => {
  return {
    type: modalActionTypes.modalSearch,
    payload: false,
  };
}