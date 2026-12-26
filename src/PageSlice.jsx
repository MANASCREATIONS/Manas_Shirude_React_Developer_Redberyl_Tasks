function PageSlice(rows, page, size){
    let items = rows.slice(page,size);
    let totalPages = items.length;
    return {items, page, totalPages};
}
export default PageSlice