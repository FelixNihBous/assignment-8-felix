"use client"

import React from 'react';
import { Typography, Button, Divider, Space } from 'antd';

const { Title, Paragraph, Text } = Typography;

const Profile = () => {
    return (
        <div className="flex flex-col items-center justify-center p-8 min-h-screen" style={{ backgroundColor: '#F5BABB' }}>
            <div className="max-w-3xl w-full p-8 shadow-lg rounded-lg" style={{ backgroundColor: '#FFF5F2', }}>

                <div className="mb-4">
                    <Title level={1}>Felix Tjong</Title>
                    <Paragraph className="mt-2">
                        Hello, my name is Felix Tjong, Currently I am studying at Tri Ratna Vocational High School and majoring in Software Engineering.
                        Now i&apos;m in 11&apos;th Grade
                    </Paragraph>
                </div>

                <Divider />

                <div className="mb-4">
                    <Space size="middle">
                        <Button type="primary">Edit</Button>
                        <Button danger>Delete</Button>
                        <Button ghost style={{ color: 'red', borderColor: 'red' }}>Cancel</Button>
                        <Button disabled>Disabled</Button>
                    </Space>
                </div>

                <Divider />

                <div className="mb-4">
                    <Title level={4}>About Me</Title>
                    <Paragraph>
                        I enjoy exploring new things.
                        In my free time, I like to read comics, watch movies, and learning a new skill
                    </Paragraph>
                    <Paragraph>
                         I am interested in many things like adding new skills for myself, I like and am interested in learning new programming languages.
                    </Paragraph>
                    <Paragraph>
                        My goal this year is to learn as much as possible and gain a lot of knowledge.
                    </Paragraph>
                </div>

                <Divider />

                <div>
                    <Space direction="vertical" size="large">
                        <Text copyable={{ text: 'felix.tjong@example.com' }}>
                            Email: felixlix537@gmail.com
                        </Text>
                        <Text editable={{ tooltip: 'Click to edit' }}>
                            Favorite Quote:
                            &quot;Kegagalan bukanlah kebalikan dari kesuksesan; kegagalan itu bagian dari kesuksesan.&quot;
                        </Text>
                    </Space>
                </div>

            </div>
        </div>
    );
};

export default Profile;
