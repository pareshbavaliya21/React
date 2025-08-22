import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchStatusAction } from "../store/fetchStatusSlice";
import { itemsAction } from "../store/itemsSlice";

const FetchItems = () => {
  const fetchStatus = useSelector((store) => store.fatchstatus);

  const dispatch = useDispatch();

  useEffect(() => {
    if (fetchStatus.fetchDone) return;
    const controller = new AbortController();
    const signal = controller.signal;

    dispatch(fetchStatusAction.markFetchingStart());
    fetch("http://localhost:8080/items", signal)
      .then((res) => res.json())
      .then(({ items }) => {
        dispatch(fetchStatusAction.markFetchDone());
        dispatch(itemsAction.addInitialItems(items[0]));
        dispatch(fetchStatusAction.markFetchingFinished());
      });
    return () => {
      controller.abort();
    };
  }, [fetchStatus]);
  return (
    <>
      <div></div>
    </>
  );
};
export default FetchItems;
