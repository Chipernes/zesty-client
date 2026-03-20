import { gql, useQuery } from '@apollo/client';
import { Table, TableSection, TableStatus } from '../../../generated/zesty.types';

export const GET_ALL_TABLES = gql`
  query FindAllTables {
    findAllTables {
      _id
      name
      number
      capacity
      section
      status
      created
      updated
    }
  }
`;

export const GET_AVAILABLE_TABLES = gql`
  query FindAllTables {
    findAllTables {
      _id
      name
      number
      capacity
      section
      status
      created
      updated
    }
  }
`;

export const useGetAllTables = () => {
  return useQuery<{ findAllTables: Table[] }>(GET_ALL_TABLES);
};

export const useGetAvailableTables = (section?: TableSection) => {
  const { data, ...rest } = useQuery<{ findAllTables: Table[] }>(GET_ALL_TABLES);

  const availableTables = data?.findAllTables?.filter((table) => {
    const isAvailable = table.status === TableStatus.AVAILABLE;
    if (section) {
      return isAvailable && table.section === section;
    }
    return isAvailable;
  }) || [];

  return { data: { findAllTables: availableTables }, ...rest };
};

export default useGetAllTables;
