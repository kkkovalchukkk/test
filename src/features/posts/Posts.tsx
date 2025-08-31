import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { createPostRequest, fetchPostsRequest } from "./actions";
import { type RootState } from "../../store";
import { Table, Form, Button, Input } from "antd";
import type { FormProps } from "antd";

type FieldType = {
  title: string;
  text: string;
};

export const Posts: React.FC = () => {
  const dispatch = useDispatch();

  const { data, isLoading, isError } = useSelector(
    (state: RootState) => state.posts
  );

  const onFinish: FormProps<FieldType>["onFinish"] = (values) => {
    console.log("Success:", values);
    dispatch(createPostRequest({ title: values.title, body: values.text }));
  };

  const onFinishFailed: FormProps<FieldType>["onFinishFailed"] = (
    errorInfo
  ) => {
    console.log("Failed:", errorInfo);
  };

  useEffect(() => {
    dispatch(fetchPostsRequest());
  }, [dispatch]);

  const columns = [
    { title: "ID пользователя", dataIndex: "userId", key: "userId" },
    { title: "ID поста", dataIndex: "postId", key: "postId" },
    { title: "Заголовок поста", dataIndex: "heading", key: "heading" },
    { title: "Текст поста", dataIndex: "text", key: "text" },
  ];

  if (isLoading) return <p>Идет загрузка...</p>;

  if (isError) return <p>Произошла ошибка на сервере</p>;

  return (
    <div>
      <h1>Посты:</h1>
      <Table
        dataSource={data.map((post) => ({
          key: post.id,
          userId: post.userId,
          postId: post.id,
          heading: post.title,
          text: post.body,
        }))}
        columns={columns}
      />
      <h2>Добавить пост</h2>
      <Form
        name="basic"
        labelCol={{ span: 8 }}
        wrapperCol={{ span: 16 }}
        style={{ maxWidth: 600 }}
        initialValues={{ remember: true }}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
      >
        <Form.Item<FieldType>
          label="Заголовок поста"
          name="title"
          rules={[{ required: true, message: "Введите заголовок поста!" }]}
        >
          <Input />
        </Form.Item>
        <Form.Item<FieldType>
          label="Текст поста"
          name="text"
          rules={[{ required: true, message: "Введите текст поста!" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item label={null}>
          <Button type="primary" htmlType="submit">
            Отправить
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};
