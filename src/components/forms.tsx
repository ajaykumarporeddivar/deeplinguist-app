'use client'
import { useState } from 'react';
import { Button, Input, Badge } from '@/components/ui';
import { Entity } from '@/lib/data';
import { useRouter } from 'next/router';

const CreateEntityForm = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState('');
  const [status, setStatus] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [errors, setErrors] = useState({ name: '', description: '', tags: '', status: '', startDate: '', endDate: '' });
  const [submitted, setSubmitted] = useState(false);
  const { query } = useRouter();
  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const entity: { [key: string]: string } = {
      name,
      description,
      tags,
      status,
      startDate,
      endDate,
    };
    if (!name) setErrors({ ...errors, name: 'Required' });
    if (!description) setErrors({ ...errors, description: 'Required' });
    if (!tags) setErrors({ ...errors, tags: 'Required' });
    if (!status) setErrors({ ...errors, status: 'Required' });
    if (!startDate) setErrors({ ...errors, startDate: 'Required' });
    if (!endDate) setErrors({ ...errors, endDate: 'Required' });
    if (name && description && tags && status && startDate && endDate) {
      setErrors({ name: '', description: '', tags: '', status: '', startDate: '', endDate: '' });
      setSubmitted(true);
      alert('✓ Entity created successfully!');
    }
  };
  const resetForm = () => {
    setName('');
    setDescription('');
    setTags('');
    setStatus('');
    setStartDate('');
    setEndDate('');
    setErrors({ name: '', description: '', tags: '', status: '', startDate: '', endDate: '' });
    setSubmitted(false);
  };

  return (
    <form onSubmit={onSubmit}>
      <h1_Create Entity</h1>
      <div className="grid grid-cols-1 gap-4">
        <div className="col-span-1">
          <Input
            label="Name"
            id="name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Enter entity name"
            errorMessage={errors.name}
          />
        </div>
        <div className="col-span-1">
          <Input
            label="Description"
            id="description"
            type="text"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Enter entity description"
            errorMessage={errors.description}
          />
        </div>
        <div className="col-span-1">
          <Input
            label="Tags"
            id="tags"
            type="text"
            value={tags}
            onChange={(event) => setTags(event.target.value)}
            placeholder="Enter entity tags"
            errorMessage={errors.tags}
          />
        </div>
        <div className="col-span-1">
          <Input
            label="Status"
            id="status"
            type="text"
            value={status}
            onChange={(event) => setStatus(event.target.value)}
            placeholder="Enter entity status"
            errorMessage={errors.status}
          />
        </div>
        <div className="col-span-1">
          <Input
            label="Start Date"
            id="startDate"
            type="date"
            value={startDate}
            onChange={(event) => setStartDate(event.target.value)}
            placeholder="Enter entity start date"
            errorMessage={errors.startDate}
          />
        </div>
        <div className="col-span-1">
          <Input
            label="End Date"
            id="endDate"
            type="date"
            value={endDate}
            onChange={(event) => setEndDate(event.target.value)}
            placeholder="Enter entity end date"
            errorMessage={errors.endDate}
          />
        </div>
      </div>
      <div className="flex justify-between">
        <Button type="reset" onClick={resetForm}>
          Reset
        </Button>
        <Button type="submit">Create</Button>
      </div>
      {submitted && (
        <div className="flex justify-center">
          <Badge className="bg-emerald-50 border-emerald-200 text-emerald-600 p-2 rounded-sm text-sm">
            Entity created successfully!
          </Badge>
        </div>
      )}
    </form>
  );
};

export default CreateEntityForm;