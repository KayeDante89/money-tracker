class CreateCollections < ActiveRecord::Migration[8.1]
  def change
    create_table :collections do |t|
      t.string :title
      t.decimal :amount
      t.string :period
      t.date :start_date

      t.timestamps
    end
  end
end
