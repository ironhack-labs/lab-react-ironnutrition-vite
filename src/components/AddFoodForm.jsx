// Your code here
import { useState } from "react";
import { Form, Input, InputNumber, Button, Divider } from "antd";

function AddFoodForm({ onAddFood }) {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    onAddFood(values);
    form.resetFields();
  };

  return (
    <div>
      <Divider>Add New Food</Divider>
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{ servings: 1, calories: 0 }}
      >
        <Form.Item
          label="Name"
          name="name"
          rules={[{ required: true, message: "Please enter food name!" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Image"
          name="image"
          rules={[{ required: true, message: "Please enter image URL!" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Calories"
          name="calories"
          rules={[{ required: true, message: "Please enter calories!" }]}
        >
          <InputNumber min={0} />
        </Form.Item>

        <Form.Item
          label="Servings"
          name="servings"
          rules={[{ required: true, message: "Please enter servings!" }]}
        >
          <InputNumber min={1} />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit">
            Create
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
}

export default AddFoodForm;
