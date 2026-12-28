import modalActionTypes from "./actionTypes";

const initialState = {
  modalReview: {
    openReview: false,
  },
  modalSearch: {
    openSearch: false,
    value: "",
  },
  modalLogSearch: {
    openLogSearch: false,
  },

  modalLogin: {
    openLogin: false,
  },
};

const modalReducer = (
  state = initialState,
  action: { type: string; payload: boolean },
) => {
  switch (action.type) {
    case modalActionTypes.modalReview:
      return {
        ...state,
        modalReview: { ...state.modalReview, openReview: action.payload },
      };
    case modalActionTypes.modalSearch:
      return {
        ...state,
        modalSearch: { ...state.modalSearch, openSearch: action.payload },
      };
    case modalActionTypes.modalLogSearch:
      return {
        ...state,
        modalLogSearch: {
          ...state.modalLogSearch,
          openLogSearch: action.payload,
        },
      };

    case modalActionTypes.modalLogin:
      return {
        ...state,
        modalLogin: { ...state.modalLogin, openLogin: action.payload },
      };

    default:
      return state;
  }
};

export default modalReducer;
