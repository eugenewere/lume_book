import { Outlet, useParams } from "react-router-dom";
import { EditorLayout } from "../../layout/EditorLayout";
import { useAppDispatch } from "../../../store";
import { useEffect } from "react";
import { editorActions } from "../../../store/editor/editor.actions";
import { useSelector } from "react-redux";
import { editorSelectors } from "../../../store/editor/editor.selectors";

export const EditorRouterWrapper = () => {
  const dispatch = useAppDispatch();
  const { orderId } = useParams();
  const order = useSelector(editorSelectors.order);

  useEffect(() => {
    if (!orderId || order) return;

    dispatch(editorActions.getOrderByIdThunk(orderId));
  }, [orderId]);

  return (
    <EditorLayout>
      <Outlet />
    </EditorLayout>
  );
};
