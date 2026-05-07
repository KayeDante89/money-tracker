class AddCollectionTypeToCollections < ActiveRecord::Migration[8.1]
  def change
    add_column :collections, :collection_type, :string, null: false, default: "budget"
  end
end
